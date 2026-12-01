import 'server-only';
import { analyseFundamentals, type FundamentalReport } from './analysis/fundamental';
import { maxDrawdown, type Drawdown } from './analysis/drawdown';
import { analyseTechnicals, type TechnicalReport } from './analysis/technical';
import { HERO_INDEX } from './content/market';
import { curatedWithSlugs, displayTicker } from './content/stocks';
import { getCandles, getCompany, getQuotes } from './market';
import type { Candle, CompanyData } from './market/types';

export type Mover = { name: string; ticker: string; slug: string; price: number; changePercent: number; currency: string };

export type HomeData = {
  hero: { candles: Candle[]; dip: Drawdown | null; label: string; last: number; changePercent: number | null } | null;
  featured: {
    company: CompanyData;
    report: FundamentalReport;
    technical: TechnicalReport | null;
    closes: number[];
    slug: string;
  } | null;
  movers: { gainers: Mover[]; losers: Mover[]; asOf: string } | null;
};

/** Rotates the featured stock daily across the Indian popular list. */
function featuredStock() {
  const indian = curatedWithSlugs.filter((s) => s.market === 'IN');
  const day = Math.floor(Date.now() / 86_400_000);
  return indian[day % indian.length];
}

/**
 * Everything the homepage shows live. Each part fails independently:
 * if the data provider is down, that section is simply left out.
 */
export async function getHomeData(): Promise<HomeData> {
  const feat = featuredStock();
  const [heroRes, companyRes, featCandlesRes, quotesRes] = await Promise.allSettled([
    getCandles(HERO_INDEX.symbol, '1d'),
    getCompany(feat.symbol),
    getCandles(feat.symbol, '1d'),
    getQuotes([HERO_INDEX.symbol, ...curatedWithSlugs.map((s) => s.symbol)]),
  ]);

  let hero: HomeData['hero'] = null;
  if (heroRes.status === 'fulfilled' && heroRes.value.length > 30) {
    const candles = heroRes.value.slice(-250); // ~12 months of trading days
    const idx = quotesRes.status === 'fulfilled' ? quotesRes.value.find((q) => q.symbol === HERO_INDEX.symbol) : undefined;
    hero = {
      candles,
      dip: maxDrawdown(candles),
      label: HERO_INDEX.label,
      last: idx?.price ?? candles[candles.length - 1].close,
      changePercent: idx?.changePercent ?? null,
    };
  }

  let featured: HomeData['featured'] = null;
  if (companyRes.status === 'fulfilled' && companyRes.value) {
    const candles = featCandlesRes.status === 'fulfilled' ? featCandlesRes.value : [];
    featured = {
      company: companyRes.value,
      report: analyseFundamentals(companyRes.value),
      technical: candles.length ? analyseTechnicals(candles) : null,
      closes: candles.slice(-90).map((c) => c.close),
      slug: feat.slug,
    };
  }

  let movers: HomeData['movers'] = null;
  if (quotesRes.status === 'fulfilled') {
    const bySymbol = new Map(quotesRes.value.map((q) => [q.symbol, q]));
    const list: Mover[] = curatedWithSlugs.flatMap((s) => {
      const q = bySymbol.get(s.symbol);
      return q && q.changePercent != null
        ? [{ name: s.name, ticker: displayTicker(s.symbol), slug: s.slug, price: q.price, changePercent: q.changePercent, currency: q.currency }]
        : [];
    });
    if (list.length >= 6) {
      const sorted = [...list].sort((a, b) => b.changePercent - a.changePercent);
      movers = { gainers: sorted.slice(0, 4), losers: sorted.slice(-4).reverse(), asOf: new Date().toISOString() };
    }
  }

  return { hero, featured, movers };
}
