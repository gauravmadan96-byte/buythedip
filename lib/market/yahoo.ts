import 'server-only';
import YahooFinance from 'yahoo-finance2';
import type {
  AnnualFinancials,
  Candle,
  CompanyData,
  Market,
  MarketDataProvider,
  MiniQuote,
  Quote,
  SearchResult,
} from './types';
import { MarketDataError } from './types';

/**
 * Yahoo Finance provider (via the yahoo-finance2 library).
 * No API key needed; covers NSE, BSE and US exchanges.
 *
 * Note: Yahoo's data is unofficial and its terms target personal use.
 * For a commercial launch, add a licensed provider implementing
 * MarketDataProvider and switch MARKET_DATA_PROVIDER.
 */

const yf = new YahooFinance({ suppressNotices: ['yahooSurvey'] });

/** Exchanges we support → display name + market. */
const EXCHANGES: Record<string, { name: string; market: Market }> = {
  NSI: { name: 'NSE', market: 'IN' },
  BSE: { name: 'BSE', market: 'IN' },
  NMS: { name: 'NASDAQ', market: 'US' },
  NGM: { name: 'NASDAQ', market: 'US' },
  NCM: { name: 'NASDAQ', market: 'US' },
  NYQ: { name: 'NYSE', market: 'US' },
  ASE: { name: 'NYSE American', market: 'US' },
};

const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

function exchangeInfo(code: string | undefined, symbol: string) {
  if (code && EXCHANGES[code]) return EXCHANGES[code];
  if (symbol.endsWith('.NS')) return EXCHANGES.NSI;
  if (symbol.endsWith('.BO')) return EXCHANGES.BSE;
  return { name: code ?? 'Unknown', market: 'US' as Market };
}

/** Converts library errors into MarketDataError. */
function wrap(e: unknown, symbol: string): never {
  const msg = e instanceof Error ? e.message : String(e);
  if (/not found|No fundamentals|Quote not found|No data found/i.test(msg)) {
    throw new MarketDataError(`No data for ${symbol}`, 'not_found');
  }
  if (/429|Too Many Requests/i.test(msg)) {
    throw new MarketDataError('Market data provider rate limit reached', 'rate_limited');
  }
  throw new MarketDataError(`Market data unavailable: ${msg.slice(0, 200)}`);
}

/** Runs fn; returns null when the symbol doesn't exist, rethrows other errors as MarketDataError. */
async function nullIfNotFound<T>(symbol: string, fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (e) {
    try {
      wrap(e, symbol);
    } catch (err) {
      if (err instanceof MarketDataError && err.kind === 'not_found') return null;
      throw err;
    }
  }
}

export const yahooProvider: MarketDataProvider = {
  name: 'yahoo',
  attribution: 'Yahoo Finance',

  async search(query) {
    try {
      const res = await yf.search(query, { quotesCount: 12, newsCount: 0, enableFuzzyQuery: true });
      const out: SearchResult[] = [];
      for (const q of res.quotes as Array<Record<string, unknown>>) {
        if (q.quoteType !== 'EQUITY' || typeof q.symbol !== 'string') continue;
        const code = typeof q.exchange === 'string' ? q.exchange : undefined;
        if (!code || !EXCHANGES[code]) continue;
        const info = EXCHANGES[code];
        const name = (q.longname || q.shortname || q.symbol) as string;
        // Funds are listed as equities by some exchanges but have no company financials
        if (/\b(ETF|BeES|Fund)\b/i.test(name)) continue;
        // skip odd listings like "TMCV-BL.NS" (block-deal series)
        if (/-[A-Z]{1,2}\.(NS|BO)$/.test(q.symbol)) continue;
        out.push({ symbol: q.symbol, name, exchange: info.name, market: info.market });
      }
      // Indian audience first: NSE, then BSE, then US listings (stable within each group).
      const rank = (r: SearchResult) => (r.exchange === 'NSE' ? 0 : r.exchange === 'BSE' ? 1 : 2);
      return out
        .map((r, i) => ({ r, i }))
        .sort((a, b) => rank(a.r) - rank(b.r) || a.i - b.i)
        .map(({ r }) => r)
        .slice(0, 8);
    } catch (e) {
      wrap(e, query);
    }
  },

  async getQuote(symbol) {
    const q = await nullIfNotFound(symbol, () =>
      yf.quoteSummary(symbol, { modules: ['price', 'summaryDetail', 'defaultKeyStatistics'] }),
    );
    if (!q?.price || q.price.quoteType !== 'EQUITY') return null;
    return mapQuote(symbol, q);
  },

  async getCompany(symbol) {
    const summary = await nullIfNotFound(symbol, () =>
      yf.quoteSummary(symbol, {
        modules: ['price', 'summaryDetail', 'defaultKeyStatistics', 'financialData', 'assetProfile'],
      }),
    );
    if (!summary?.price || summary.price.quoteType !== 'EQUITY') return null;

    // Annual statements: last ~6 fiscal years.
    let annuals: AnnualFinancials[] = [];
    try {
      const from = new Date();
      from.setFullYear(from.getFullYear() - 7);
      const rows = (await yf.fundamentalsTimeSeries(symbol, {
        period1: from.toISOString().slice(0, 10),
        type: 'annual',
        module: 'all',
      })) as Array<Record<string, unknown>>;
      annuals = rows
        .map((r) => ({
          fiscalYearEnd: new Date(r.date as string | Date).toISOString().slice(0, 10),
          revenue: num(r.totalRevenue),
          netIncome: num(r.netIncome) ?? num(r.netIncomeCommonStockholders),
          ebit: num(r.EBIT),
          operatingCashFlow: num(r.operatingCashFlow),
          freeCashFlow: num(r.freeCashFlow),
          capitalExpenditure: num(r.capitalExpenditure),
          totalDebt: num(r.totalDebt),
          equity: num(r.stockholdersEquity) ?? num(r.commonStockEquity),
          totalAssets: num(r.totalAssets),
          currentLiabilities: num(r.currentLiabilities),
          dividendsPaid: num(r.cashDividendsPaid),
          sharesOutstanding: num(r.ordinarySharesNumber) ?? num(r.shareIssued),
        }))
        // drop rows that are completely empty (Yahoo pads the series)
        .filter((a) => a.revenue !== null || a.netIncome !== null)
        .sort((a, b) => a.fiscalYearEnd.localeCompare(b.fiscalYearEnd));
    } catch {
      annuals = []; // statements unavailable — report shows "not available"
    }

    // Optional chaining keeps typings while tolerating missing modules.
    const sd = summary.summaryDetail;
    const ks = summary.defaultKeyStatistics;
    const fd = summary.financialData;
    const ap = summary.assetProfile;
    const de = num(fd?.debtToEquity);

    const quote = mapQuote(symbol, summary);
    // Some listings intermittently lack market cap in the feed: derive it from reported shares.
    const shares = [...annuals].reverse().find((a) => a.sharesOutstanding != null)?.sharesOutstanding ?? null;
    if (quote.marketCap == null && quote.price != null && shares != null) quote.marketCap = quote.price * shares;

    return {
      quote,
      profile: {
        sector: ap?.sector ?? null,
        industry: ap?.industry ?? null,
        description: ap?.longBusinessSummary ?? null,
        website: ap?.website ?? null,
        employees: num(ap?.fullTimeEmployees),
        country: ap?.country ?? null,
      },
      stats: {
        peRatio: num(sd?.trailingPE),
        pbRatio: num(ks?.priceToBook),
        eps: num(ks?.trailingEps),
        dividendYield: num(sd?.dividendYield) ?? num(sd?.trailingAnnualDividendYield),
        roe: num(fd?.returnOnEquity),
        debtToEquity: de === null ? null : de / 100, // Yahoo reports D/E as a percentage
        profitMargin: num(fd?.profitMargins),
        operatingMargin: num(fd?.operatingMargins),
        currentRatio: num(fd?.currentRatio),
        beta: num(sd?.beta),
      },
      annuals,
      financialCurrency: fd?.financialCurrency ?? summary.price.currency ?? null,
      source: 'Yahoo Finance',
      fetchedAt: new Date().toISOString(),
    } satisfies CompanyData;
  },

  async getQuotes(symbols) {
    try {
      const rows = (await yf.quote(symbols, {
        fields: ['symbol', 'shortName', 'longName', 'regularMarketPrice', 'regularMarketChangePercent', 'currency', 'quoteType'],
      })) as unknown as Array<Record<string, unknown>>;
      const list = Array.isArray(rows) ? rows : [rows];
      return list.flatMap((q): MiniQuote[] => {
        const price = num(q.regularMarketPrice);
        if (price == null || typeof q.symbol !== 'string') return [];
        return [
          {
            symbol: q.symbol,
            name: String(q.longName || q.shortName || q.symbol),
            price,
            changePercent: num(q.regularMarketChangePercent),
            currency: String(q.currency ?? 'USD'),
            isIndex: q.quoteType === 'INDEX',
          },
        ];
      });
    } catch (e) {
      wrap(e, symbols.join(','));
    }
  },

  async getCandles(symbol, interval) {
    const years = interval === '1d' ? 2 : interval === '1wk' ? 6 : 15;
    const from = new Date();
    from.setFullYear(from.getFullYear() - years);
    try {
      const res = await yf.chart(symbol, { period1: from, interval });
      const offset = (res.meta.gmtoffset ?? 0) * 1000;
      const seen = new Set<string>();
      const candles: Candle[] = [];
      for (const q of res.quotes) {
        if (q.open == null || q.high == null || q.low == null || q.close == null) continue;
        const time = new Date(new Date(q.date).getTime() + offset).toISOString().slice(0, 10);
        if (seen.has(time)) continue;
        seen.add(time);
        candles.push({ time, open: q.open, high: q.high, low: q.low, close: q.close, volume: q.volume ?? 0 });
      }
      return candles;
    } catch (e) {
      wrap(e, symbol);
    }
  },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapQuote(symbol: string, q: any): Quote {
  const p = q.price ?? {};
  const sd = q.summaryDetail ?? {};
  const ks = q.defaultKeyStatistics ?? {};
  const info = exchangeInfo(p.exchange, symbol);
  const price = num(p.regularMarketPrice);
  const shares = num(ks.sharesOutstanding);
  const marketCap =
    num(p.marketCap) ?? num(sd.marketCap) ?? num(sd.nonDilutedMarketCap) ?? (price && shares ? price * shares : null);
  const changePct = num(p.regularMarketChangePercent);

  return {
    symbol: p.symbol ?? symbol,
    name: p.longName || p.shortName || symbol,
    exchange: info.name,
    market: info.market,
    currency: p.currency ?? 'USD',
    price,
    change: num(p.regularMarketChange),
    changePercent: changePct === null ? null : changePct * 100,
    previousClose: num(p.regularMarketPreviousClose),
    dayHigh: num(p.regularMarketDayHigh),
    dayLow: num(p.regularMarketDayLow),
    fiftyTwoWeekHigh: num(sd.fiftyTwoWeekHigh),
    fiftyTwoWeekLow: num(sd.fiftyTwoWeekLow),
    marketCap,
    volume: num(p.regularMarketVolume),
    asOf: p.regularMarketTime ? new Date(p.regularMarketTime).toISOString() : null,
    delayMinutes: num(p.exchangeDataDelayedBy),
  };
}
