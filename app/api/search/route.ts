import { NextRequest } from 'next/server';
import { searchStocks, stockSlug } from '@/lib/market';
import { MarketDataError } from '@/lib/market/types';
import { clientIp, jsonError, rateLimit } from '@/lib/rate-limit';

const VALID = /^[\p{L}\p{N} .&'\-]{1,60}$/u;

/** GET /api/search?q=reliance → matching NSE/BSE/US equities. */
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get('q') ?? '').trim().replace(/\s+/g, ' ');
  if (!q || !VALID.test(q)) return jsonError('Enter 1–60 letters, numbers or spaces.', 400);

  const rl = rateLimit(`search:${clientIp(req)}`, 40, 60_000);
  if (!rl.ok) return jsonError('Too many searches. Please wait a moment.', 429, {}, { 'Retry-After': String(rl.retryAfter) });

  try {
    const results = await searchStocks(q.toLowerCase());
    return Response.json(
      { ok: true, results: results.map((r) => ({ ...r, slug: stockSlug(r.name, r.symbol) })) },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
    );
  } catch (e) {
    const rate = e instanceof MarketDataError && e.kind === 'rate_limited';
    return jsonError(
      rate ? 'Search is busy right now. Please try again in a minute.' : 'Search is temporarily unavailable.',
      rate ? 503 : 502,
    );
  }
}
