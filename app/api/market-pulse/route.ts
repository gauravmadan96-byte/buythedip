import { INDICES } from '@/lib/content/market';
import { getQuotes } from '@/lib/market';

/**
 * GET /api/market-pulse → current index levels for the ticker tape.
 * Indices only: we don't stream prices of individual stocks, in keeping
 * with our education-first, no-tips approach. Cached for 2 minutes.
 */
export async function GET() {
  try {
    const quotes = await getQuotes(INDICES.map((i) => i.symbol));
    const bySymbol = new Map(quotes.map((q) => [q.symbol, q]));
    const indices = INDICES.flatMap((i) => {
      const q = bySymbol.get(i.symbol);
      return q ? [{ label: i.label, price: q.price, changePercent: q.changePercent, currency: q.currency }] : [];
    });
    return Response.json(
      { ok: true, indices, asOf: new Date().toISOString() },
      { headers: { 'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=600' } },
    );
  } catch {
    return Response.json({ ok: false, error: 'Index levels are temporarily unavailable.' }, { status: 503 });
  }
}
