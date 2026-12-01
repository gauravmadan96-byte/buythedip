import { curatedWithSlugs, displayTicker } from '@/lib/content/stocks';
import { INDICES } from '@/lib/content/market';
import { getQuotes } from '@/lib/market';

/**
 * GET /api/market-pulse → live index levels and the day's moves for the
 * popular stocks. Feeds the ticker tape. Cached at the edge for 2 minutes.
 */
export async function GET() {
  try {
    const symbols = [...INDICES.map((i) => i.symbol), ...curatedWithSlugs.map((s) => s.symbol)];
    const quotes = await getQuotes(symbols);
    const bySymbol = new Map(quotes.map((q) => [q.symbol, q]));
    const indices = INDICES.flatMap((i) => {
      const q = bySymbol.get(i.symbol);
      return q ? [{ label: i.label, price: q.price, changePercent: q.changePercent, currency: q.currency }] : [];
    });
    const stocks = curatedWithSlugs.flatMap((s) => {
      const q = bySymbol.get(s.symbol);
      return q
        ? [{ label: displayTicker(s.symbol), name: s.name, slug: s.slug, price: q.price, changePercent: q.changePercent, currency: q.currency }]
        : [];
    });
    return Response.json(
      { ok: true, indices, stocks, asOf: new Date().toISOString() },
      { headers: { 'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=600' } },
    );
  } catch {
    return Response.json({ ok: false, error: 'Live prices are temporarily unavailable.' }, { status: 503 });
  }
}
