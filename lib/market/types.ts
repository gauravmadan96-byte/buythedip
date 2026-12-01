/**
 * Provider-neutral market data types. Every provider (Yahoo, FMP,
 * Twelve Data…) maps its responses into these shapes, so the analysis
 * code and UI never depend on a specific vendor.
 *
 * Convention: a missing value is `null`, never 0 or a guess.
 */

export type Market = 'IN' | 'US';

export type SearchResult = {
  symbol: string; // provider symbol, e.g. "RELIANCE.NS", "AAPL"
  name: string;
  exchange: string; // display name, e.g. "NSE", "NASDAQ"
  market: Market;
};

export type Quote = {
  symbol: string;
  name: string;
  exchange: string;
  market: Market;
  currency: string; // ISO code, e.g. "INR", "USD"
  price: number | null;
  change: number | null;
  changePercent: number | null; // percent, e.g. 1.25 = +1.25%
  previousClose: number | null;
  dayHigh: number | null;
  dayLow: number | null;
  fiftyTwoWeekHigh: number | null;
  fiftyTwoWeekLow: number | null;
  /** From the feed, or price × latest reported shares outstanding when the feed omits it. */
  marketCap: number | null;
  volume: number | null;
  /** When the price was last updated by the exchange. */
  asOf: string | null; // ISO
  /** Minutes the feed is delayed (0 = real-time). */
  delayMinutes: number | null;
};

export type Profile = {
  sector: string | null;
  industry: string | null;
  description: string | null;
  website: string | null;
  employees: number | null;
  country: string | null;
};

/** Ratios reported by the provider for the trailing twelve months. */
export type KeyStats = {
  peRatio: number | null;
  pbRatio: number | null;
  eps: number | null; // trailing EPS, in the quote (trading) currency
  dividendYield: number | null; // fraction, 0.012 = 1.2%
  roe: number | null; // fraction
  debtToEquity: number | null; // ratio, 0.44 = 44%
  profitMargin: number | null; // fraction
  operatingMargin: number | null; // fraction
  currentRatio: number | null;
  beta: number | null;
};

/** One fiscal year of financial statement data. Amounts in `currency`. */
export type AnnualFinancials = {
  fiscalYearEnd: string; // ISO date
  revenue: number | null;
  netIncome: number | null;
  ebit: number | null;
  operatingCashFlow: number | null;
  freeCashFlow: number | null;
  capitalExpenditure: number | null;
  totalDebt: number | null;
  equity: number | null;
  totalAssets: number | null;
  currentLiabilities: number | null;
  dividendsPaid: number | null;
  sharesOutstanding: number | null;
};

export type CompanyData = {
  quote: Quote;
  profile: Profile;
  stats: KeyStats;
  /** Oldest → newest. */
  annuals: AnnualFinancials[];
  /** Financial statements currency (can differ from quote currency for ADRs). */
  financialCurrency: string | null;
  source: string;
  fetchedAt: string; // ISO
};

export type Interval = '1d' | '1wk' | '1mo';

export type Candle = {
  time: string; // YYYY-MM-DD
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

/** Lightweight quote for tickers and lists (indices allowed). */
export type MiniQuote = {
  symbol: string;
  name: string;
  price: number;
  changePercent: number | null; // percent
  currency: string;
  isIndex: boolean;
};

export interface MarketDataProvider {
  readonly name: string;
  readonly attribution: string;
  search(query: string): Promise<SearchResult[]>;
  /** Returns null if the symbol does not exist. */
  getCompany(symbol: string): Promise<CompanyData | null>;
  getQuote(symbol: string): Promise<Quote | null>;
  getCandles(symbol: string, interval: Interval): Promise<Candle[]>;
  /** Batch quotes for many symbols at once; unknown symbols are skipped. */
  getQuotes(symbols: string[]): Promise<MiniQuote[]>;
}

export class MarketDataError extends Error {
  constructor(
    message: string,
    readonly kind: 'unavailable' | 'rate_limited' | 'not_found' = 'unavailable',
  ) {
    super(message);
    this.name = 'MarketDataError';
  }
}
