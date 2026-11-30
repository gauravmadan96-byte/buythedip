import { stockSlug } from '../market/symbols';

/**
 * Curated stocks: pre-rendered at build time, indexable, listed in
 * sitemap-stocks.xml and shown as "popular" on the tool pages.
 *
 * Only well-covered, liquid stocks belong here, to avoid thousands of
 * thin auto-generated pages. Names must match the data provider's company
 * name exactly so the slug is canonical. Any other stock a visitor
 * searches still works, but is served with noindex.
 */

export type CuratedStock = { symbol: string; name: string; market: 'IN' | 'US' };

export const curatedStocks: CuratedStock[] = [
  { symbol: 'RELIANCE.NS', name: 'Reliance Industries Limited', market: 'IN' },
  { symbol: 'TCS.NS', name: 'Tata Consultancy Services Limited', market: 'IN' },
  { symbol: 'HDFCBANK.NS', name: 'HDFC Bank Limited', market: 'IN' },
  { symbol: 'INFY.NS', name: 'Infosys Limited', market: 'IN' },
  { symbol: 'ICICIBANK.NS', name: 'ICICI Bank Limited', market: 'IN' },
  { symbol: 'HINDUNILVR.NS', name: 'Hindustan Unilever Limited', market: 'IN' },
  { symbol: 'ITC.NS', name: 'ITC Limited', market: 'IN' },
  { symbol: 'SBIN.NS', name: 'State Bank of India', market: 'IN' },
  { symbol: 'BHARTIARTL.NS', name: 'Bharti Airtel Limited', market: 'IN' },
  { symbol: 'LT.NS', name: 'Larsen & Toubro Limited', market: 'IN' },
  { symbol: 'ASIANPAINT.NS', name: 'Asian Paints Limited', market: 'IN' },
  { symbol: 'MARUTI.NS', name: 'Maruti Suzuki India Limited', market: 'IN' },
  { symbol: 'AAPL', name: 'Apple Inc.', market: 'US' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', market: 'US' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', market: 'US' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', market: 'US' },
  { symbol: 'AMZN', name: 'Amazon.com, Inc.', market: 'US' },
  { symbol: 'TSLA', name: 'Tesla, Inc.', market: 'US' },
];

export const curatedWithSlugs = curatedStocks.map((s) => ({ ...s, slug: stockSlug(s.name, s.symbol) }));

export function isCurated(symbol: string) {
  return curatedStocks.some((s) => s.symbol === symbol);
}

/** Display ticker without the exchange suffix: "RELIANCE.NS" → "RELIANCE". */
export function displayTicker(symbol: string) {
  return symbol.replace(/\.(NS|BO)$/, '');
}

/** Related stocks: same market first, excluding the current one. */
export function relatedStocks(symbol: string, market: 'IN' | 'US', count = 6) {
  const others = curatedWithSlugs.filter((s) => s.symbol !== symbol);
  return [...others.filter((s) => s.market === market), ...others.filter((s) => s.market !== market)].slice(0, count);
}
