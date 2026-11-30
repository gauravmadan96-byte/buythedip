import { NextRequest } from 'next/server';
import { analyseTechnicals, chartSeries } from '@/lib/analysis/technical';
import { getCandles } from '@/lib/market';
import { isValidSymbol } from '@/lib/market/symbols';
import { MarketDataError, type Interval } from '@/lib/market/types';
import { clientIp, jsonError, rateLimit } from '@/lib/rate-limit';

const INTERVALS: Interval[] = ['1d', '1wk', '1mo'];
const PERIOD_NAME: Record<Interval, string> = { '1d': 'day', '1wk': 'week', '1mo': 'month' };

/** GET /api/chart/AAPL?interval=1wk → candles, indicator series and analysis. */
export async function GET(req: NextRequest, ctx: { params: Promise<{ symbol: string }> }) {
  const symbol = decodeURIComponent((await ctx.params).symbol).toUpperCase();
  const interval = (req.nextUrl.searchParams.get('interval') ?? '1d') as Interval;
  if (!isValidSymbol(symbol) || !INTERVALS.includes(interval)) return jsonError('Invalid symbol or interval.', 400);

  const rl = rateLimit(`chart:${clientIp(req)}`, 60, 60_000);
  if (!rl.ok) return jsonError('Too many requests. Please wait a moment.', 429);

  try {
    const candles = await getCandles(symbol, interval);
    if (candles.length === 0) return jsonError('No price history available for this stock.', 404);
    return Response.json(
      {
        ok: true,
        interval,
        candles,
        series: chartSeries(candles),
        report: analyseTechnicals(candles, PERIOD_NAME[interval]),
      },
      { headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=3600' } },
    );
  } catch (e) {
    const notFound = e instanceof MarketDataError && e.kind === 'not_found';
    return jsonError(notFound ? 'Stock not found.' : 'Price data is temporarily unavailable.', notFound ? 404 : 503);
  }
}
