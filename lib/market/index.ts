import 'server-only';
import { unstable_cache } from 'next/cache';
import { cache } from 'react';
import { stockSlug, symbolCandidates } from './symbols';
import type { Candle, CompanyData, Interval, MarketDataProvider, MiniQuote, Quote, SearchResult } from './types';
import { yahooProvider } from './yahoo';

/**
 * Entry point for all market data. Pages and API routes import from
 * here, never from a provider directly.
 *
 * To switch providers, implement MarketDataProvider (see yahoo.ts) and
 * register it below; select it with MARKET_DATA_PROVIDER.
 */
const providers: Record<string, MarketDataProvider> = {
  yahoo: yahooProvider,
};

export const provider: MarketDataProvider = providers[process.env.MARKET_DATA_PROVIDER ?? 'yahoo'] ?? yahooProvider;

const MIN = 60;
const HOUR = 60 * MIN;

// unstable_cache stores results in Next's data cache (shared across
// requests and, on Vercel, across instances). React `cache` dedupes
// calls within one request (e.g. generateMetadata + page).

export const searchStocks = cache(
  unstable_cache(async (q: string): Promise<SearchResult[]> => provider.search(q), ['search', provider.name], {
    revalidate: 6 * HOUR,
  }),
);

export const getCompany = cache(
  unstable_cache(async (symbol: string): Promise<CompanyData | null> => provider.getCompany(symbol), ['company', provider.name], {
    revalidate: 1 * HOUR,
  }),
);

export const getQuote = cache(
  unstable_cache(async (symbol: string): Promise<Quote | null> => provider.getQuote(symbol), ['quote', provider.name], {
    revalidate: 15 * MIN,
  }),
);

export const getCandles = cache(
  unstable_cache(
    async (symbol: string, interval: Interval): Promise<Candle[]> => provider.getCandles(symbol, interval),
    ['candles', provider.name],
    { revalidate: 15 * MIN },
  ),
);

export const getQuotes = cache(
  unstable_cache(async (symbols: string[]): Promise<MiniQuote[]> => provider.getQuotes(symbols), ['quotes', provider.name], {
    revalidate: 2 * MIN,
  }),
);

export type ResolvedStock = { symbol: string; name: string; slug: string };

/**
 * Turns a URL slug into a real symbol by checking candidates against
 * the provider. Returns the canonical slug so callers can redirect
 * non-canonical URLs.
 */
export const resolveStockSlug = cache(async (slug: string): Promise<ResolvedStock | null> => {
  if (!/^[a-z0-9-]{2,120}$/.test(slug)) return null;
  let fallback: ResolvedStock | null = null;
  for (const symbol of symbolCandidates(slug)) {
    const quote = await getQuote(symbol);
    if (!quote) continue;
    const found = { symbol: quote.symbol, name: quote.name, slug: stockSlug(quote.name, quote.symbol) };
    if (found.slug === slug) return found; // exact match wins
    fallback ??= found;
  }
  return fallback;
});

export { stockSlug };
export type { Candle, CompanyData, Interval, MiniQuote, Quote, SearchResult };
