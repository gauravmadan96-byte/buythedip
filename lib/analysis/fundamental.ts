/**
 * Fundamental analysis engine. Pure functions: CompanyData in, report out.
 * Every number comes from the provider data; nothing is estimated or
 * invented. Missing inputs produce `null` metrics and are excluded from
 * the score.
 */
import type { AnnualFinancials, CompanyData } from '../market/types';

export type Rating = 'good' | 'fair' | 'weak' | 'na';

export type Metric = {
  key: string;
  value: number | null;
  /** Optional secondary value (e.g. 3-year CAGR alongside YoY). */
  secondary?: number | null;
  rating: Rating;
  /** Company-specific one-line reading of the number. */
  insight: string;
};

export type ScoreComponent = {
  key: string;
  label: string;
  category: Category;
  max: number;
  earned: number | null; // null = no data, excluded
  basis: string;
};

export type Category = 'growth' | 'profitability' | 'health' | 'valuation';

export const CATEGORY_LABELS: Record<Category, string> = {
  growth: 'Growth',
  profitability: 'Profitability',
  health: 'Financial health',
  valuation: 'Valuation',
};

export type FundamentalReport = {
  metrics: Record<
    | 'revenueGrowth'
    | 'profitGrowth'
    | 'eps'
    | 'pe'
    | 'pb'
    | 'roe'
    | 'roce'
    | 'debtToEquity'
    | 'dividendYield'
    | 'netMargin'
    | 'operatingMargin'
    | 'cashFlow',
    Metric
  >;
  score: number | null; // 0–100, null when data is insufficient
  scoreLabel: string;
  categories: { category: Category; label: string; earned: number; max: number; pct: number | null }[];
  components: ScoreComponent[];
  health: { label: 'Strong' | 'Moderate' | 'Weak' | 'Insufficient data'; detail: string };
  strengths: string[];
  risks: string[];
  isFinancialSector: boolean;
  dataComplete: boolean;
  missing: string[];
  latestYear: AnnualFinancials | null;
  history: AnnualFinancials[];
};

// ───────────────────────── helpers ─────────────────────────

export function yoy(curr: number | null, prev: number | null): number | null {
  if (curr == null || prev == null || prev === 0) return null;
  return (curr - prev) / Math.abs(prev);
}

/** Compound annual growth; only defined when both ends are positive. */
export function cagr(first: number | null, last: number | null, years: number): number | null {
  if (first == null || last == null || first <= 0 || last <= 0 || years <= 0) return null;
  return Math.pow(last / first, 1 / years) - 1;
}

/** Score against descending thresholds: [[min, points], ...]. */
function tier(value: number | null, tiers: [number, number][], below: number): number | null {
  if (value == null) return null;
  for (const [min, pts] of tiers) if (value >= min) return pts;
  return below;
}

function lastN<T>(arr: T[], n: number) {
  return arr.slice(Math.max(0, arr.length - n));
}

const pct = (f: number) => `${(f * 100).toFixed(1)}%`;

// ───────────────────────── main ─────────────────────────

export function analyseFundamentals(data: CompanyData): FundamentalReport {
  const { stats, profile, quote } = data;
  const history = lastN(data.annuals, 5);
  const latest = history.at(-1) ?? null;
  const prev = history.at(-2) ?? null;
  const base3 = history.length >= 4 ? history.at(-4)! : history[0] ?? null;
  const years3 = base3 && latest ? history.indexOf(latest) - history.indexOf(base3) : 0;

  const isFinancialSector = /financial|bank|insurance/i.test(`${profile.sector ?? ''} ${profile.industry ?? ''}`);

  // ── raw values ──
  const revYoy = yoy(latest?.revenue ?? null, prev?.revenue ?? null);
  const revCagr = cagr(base3?.revenue ?? null, latest?.revenue ?? null, years3);
  const npYoy = yoy(latest?.netIncome ?? null, prev?.netIncome ?? null);
  const npCagr = cagr(base3?.netIncome ?? null, latest?.netIncome ?? null, years3);

  const computedRoe =
    latest?.netIncome != null && latest?.equity != null && latest.equity > 0 ? latest.netIncome / latest.equity : null;
  const roe = stats.roe ?? computedRoe;

  const capitalEmployed =
    latest?.totalAssets != null && latest?.currentLiabilities != null ? latest.totalAssets - latest.currentLiabilities : null;
  const roce =
    !isFinancialSector && latest?.ebit != null && capitalEmployed != null && capitalEmployed > 0
      ? latest.ebit / capitalEmployed
      : null;

  const computedDe =
    latest?.totalDebt != null && latest?.equity != null && latest.equity > 0 ? latest.totalDebt / latest.equity : null;
  const debtToEquity = isFinancialSector ? null : (stats.debtToEquity ?? computedDe);

  const netMargin =
    stats.profitMargin ??
    (latest?.netIncome != null && latest?.revenue ? latest.netIncome / latest.revenue : null);
  const ocf = latest?.operatingCashFlow ?? null;
  const fcf = latest?.freeCashFlow ?? null;
  const cashConversion = ocf != null && latest?.netIncome != null && latest.netIncome > 0 ? ocf / latest.netIncome : null;

  // ── score components (each 12.5 → 4 categories × 25) ──
  const P = 12.5;
  const components: ScoreComponent[] = [
    {
      key: 'revenueCagr',
      label: 'Revenue growth (3-yr CAGR)',
      category: 'growth',
      max: P,
      earned: tier(revCagr ?? revYoy, [[0.15, P], [0.1, 10], [0.05, 7], [0, 4]], 0),
      basis: '≥15% full marks · 10% · 5% · 0%',
    },
    {
      key: 'profitCagr',
      label: 'Net profit growth (3-yr CAGR)',
      category: 'growth',
      max: P,
      earned:
        latest?.netIncome != null && latest.netIncome <= 0 ? 0 : tier(npCagr ?? npYoy, [[0.15, P], [0.1, 10], [0.05, 7], [0, 4]], 0),
      basis: '≥15% full marks · loss-making scores 0',
    },
    {
      key: 'roe',
      label: 'Return on equity',
      category: 'profitability',
      max: P,
      earned: tier(roe, [[0.2, P], [0.15, 10], [0.1, 7], [0.05, 4]], 0),
      basis: '≥20% full marks · 15% · 10% · 5%',
    },
    {
      key: 'netMargin',
      label: 'Net profit margin',
      category: 'profitability',
      max: P,
      earned: tier(netMargin, [[0.2, P], [0.1, 10], [0.05, 6], [0, 3]], 0),
      basis: '≥20% full marks · 10% · 5% · 0%',
    },
    {
      key: 'debt',
      label: 'Debt-to-equity',
      category: 'health',
      max: P,
      earned:
        debtToEquity == null ? null : debtToEquity <= 0.3 ? P : debtToEquity <= 0.6 ? 10 : debtToEquity <= 1 ? 7 : debtToEquity <= 2 ? 3 : 0,
      basis: isFinancialSector ? 'Not applicable to financial companies' : '≤0.3 full marks · 0.6 · 1.0 · 2.0',
    },
    {
      key: 'cash',
      label: 'Cash conversion (operating cash ÷ profit)',
      category: 'health',
      max: P,
      earned:
        ocf == null
          ? null
          : ocf <= 0
            ? 0
            : cashConversion == null
              ? 6
              : tier(cashConversion, [[1, P], [0.8, 10], [0.5, 6]], 3),
      basis: '≥100% full marks · 80% · 50% · negative cash flow scores 0',
    },
    {
      key: 'pe',
      label: 'P/E ratio',
      category: 'valuation',
      max: P,
      earned:
        latest?.netIncome != null && latest.netIncome <= 0
          ? 0
          : stats.peRatio == null
            ? null
            : stats.peRatio <= 15
              ? P
              : stats.peRatio <= 25
                ? 10
                : stats.peRatio <= 40
                  ? 6
                  : stats.peRatio <= 60
                    ? 3
                    : 1,
      basis: '≤15 full marks · 25 · 40 · 60',
    },
    {
      key: 'pb',
      label: 'P/B ratio',
      category: 'valuation',
      max: P,
      earned:
        stats.pbRatio == null || stats.pbRatio <= 0
          ? null
          : stats.pbRatio <= 1.5
            ? P
            : stats.pbRatio <= 3
              ? 10
              : stats.pbRatio <= 6
                ? 6
                : stats.pbRatio <= 10
                  ? 3
                  : 1,
      basis: '≤1.5 full marks · 3 · 6 · 10',
    },
  ];

  const available = components.filter((c) => c.earned != null);
  const maxAvail = available.reduce((s, c) => s + c.max, 0);
  const earned = available.reduce((s, c) => s + (c.earned ?? 0), 0);
  // Need at least 6 of 8 components (75% of weight) for a fair score.
  const score = maxAvail >= 75 ? Math.round((earned / maxAvail) * 100) : null;

  const categories = (Object.keys(CATEGORY_LABELS) as Category[]).map((category) => {
    const cs = components.filter((c) => c.category === category && c.earned != null);
    const max = cs.reduce((s, c) => s + c.max, 0);
    const e = cs.reduce((s, c) => s + (c.earned ?? 0), 0);
    return { category, label: CATEGORY_LABELS[category], earned: e, max, pct: max ? e / max : null };
  });

  const scoreLabel =
    score == null ? 'Insufficient data' : score >= 75 ? 'Strong' : score >= 60 ? 'Good' : score >= 45 ? 'Average' : score >= 30 ? 'Weak' : 'Poor';

  const healthCat = categories.find((c) => c.category === 'health')!;
  const health: FundamentalReport['health'] =
    healthCat.pct == null
      ? { label: 'Insufficient data', detail: 'Not enough balance sheet and cash flow data to assess financial health.' }
      : healthCat.pct >= 0.75
        ? { label: 'Strong', detail: 'Low reliance on debt and profits are backed by real cash flow.' }
        : healthCat.pct >= 0.5
          ? { label: 'Moderate', detail: 'Balance sheet is acceptable, but debt or cash conversion deserves attention.' }
          : { label: 'Weak', detail: 'High debt and/or weak cash generation. Read the risks below carefully.' };

  // ── metrics with ratings + insights ──
  const rate = (v: number | null, good: (x: number) => boolean, fair: (x: number) => boolean): Rating =>
    v == null ? 'na' : good(v) ? 'good' : fair(v) ? 'fair' : 'weak';

  const metrics: FundamentalReport['metrics'] = {
    revenueGrowth: {
      key: 'revenueGrowth',
      value: revYoy,
      secondary: revCagr,
      rating: rate(revCagr ?? revYoy, (x) => x >= 0.1, (x) => x >= 0.03),
      insight:
        revYoy == null
          ? 'Not enough annual data to calculate revenue growth.'
          : `Revenue ${revYoy >= 0 ? 'grew' : 'fell'} ${pct(Math.abs(revYoy))} in the latest year${revCagr != null ? ` and ${pct(revCagr)} a year on average over ${years3} years` : ''}.`,
    },
    profitGrowth: {
      key: 'profitGrowth',
      value: npYoy,
      secondary: npCagr,
      rating:
        latest?.netIncome != null && latest.netIncome <= 0
          ? 'weak'
          : rate(npCagr ?? npYoy, (x) => x >= 0.1, (x) => x >= 0.03),
      insight:
        latest?.netIncome != null && latest.netIncome <= 0
          ? 'The company reported a net loss in the latest year.'
          : npYoy == null
            ? 'Not enough annual data to calculate profit growth.'
            : `Net profit ${npYoy >= 0 ? 'grew' : 'fell'} ${pct(Math.abs(npYoy))} in the latest year${npCagr != null ? `, averaging ${pct(npCagr)} a year over ${years3} years` : ''}.`,
    },
    eps: {
      key: 'eps',
      value: stats.eps,
      rating: stats.eps == null ? 'na' : stats.eps > 0 ? 'good' : 'weak',
      insight: stats.eps == null ? 'EPS not available.' : stats.eps > 0 ? 'The company is profitable on a per-share basis.' : 'Negative EPS: the company is loss-making.',
    },
    pe: {
      key: 'pe',
      value: stats.peRatio,
      rating: rate(stats.peRatio, (x) => x > 0 && x <= 25, (x) => x > 0 && x <= 45),
      insight:
        stats.peRatio == null
          ? 'P/E is not meaningful (no earnings data or the company is loss-making).'
          : stats.peRatio > 45
            ? `At ${stats.peRatio.toFixed(1)}× earnings, the market is pricing in high future growth.`
            : stats.peRatio > 25
              ? `At ${stats.peRatio.toFixed(1)}× earnings, the stock is moderately priced relative to profits.`
              : `At ${stats.peRatio.toFixed(1)}× earnings, the valuation is modest relative to profits.`,
    },
    pb: {
      key: 'pb',
      value: stats.pbRatio,
      rating: rate(stats.pbRatio, (x) => x > 0 && x <= 3, (x) => x > 0 && x <= 8),
      insight:
        stats.pbRatio == null
          ? 'P/B not available.'
          : `The stock trades at ${stats.pbRatio.toFixed(2)}× its book value${stats.pbRatio < 1 ? ', below its accounting net worth' : ''}.`,
    },
    roe: {
      key: 'roe',
      value: roe,
      rating: rate(roe, (x) => x >= 0.15, (x) => x >= 0.08),
      insight: roe == null ? 'ROE not available.' : `Earns ${pct(roe)} on shareholders’ equity${roe >= 0.15 ? ', a strong return' : roe >= 0.08 ? ', a moderate return' : ', a weak return'}.`,
    },
    roce: {
      key: 'roce',
      value: roce,
      rating: rate(roce, (x) => x >= 0.15, (x) => x >= 0.08),
      insight: isFinancialSector
        ? 'ROCE is not meaningful for banks and other financial companies.'
        : roce == null
          ? 'Not enough balance sheet data to calculate ROCE reliably.'
          : `Generates ${pct(roce)} operating return on the capital employed in the business.`,
    },
    debtToEquity: {
      key: 'debtToEquity',
      value: debtToEquity,
      rating: rate(debtToEquity, (x) => x <= 0.5, (x) => x <= 1),
      insight: isFinancialSector
        ? 'Debt-to-equity is not meaningful for banks: borrowing is part of their core business.'
        : debtToEquity == null
          ? 'Debt data not available.'
          : debtToEquity <= 0.1
            ? 'Practically debt-free.'
            : `Has ${debtToEquity.toFixed(2)} of debt for every 1 of equity${debtToEquity > 1 ? ', which is high' : ''}.`,
    },
    dividendYield: {
      key: 'dividendYield',
      value: stats.dividendYield,
      rating: stats.dividendYield == null ? 'na' : stats.dividendYield >= 0.02 ? 'good' : 'fair',
      insight:
        stats.dividendYield == null || stats.dividendYield === 0
          ? 'Pays no regular dividend, or none is reported.'
          : `Pays ${pct(stats.dividendYield)} of the share price as dividends each year.`,
    },
    netMargin: {
      key: 'netMargin',
      value: netMargin,
      rating: rate(netMargin, (x) => x >= 0.15, (x) => x >= 0.05),
      insight: netMargin == null ? 'Margin not available.' : `Keeps ${pct(netMargin)} of revenue as net profit.`,
    },
    operatingMargin: {
      key: 'operatingMargin',
      value: stats.operatingMargin,
      rating: rate(stats.operatingMargin, (x) => x >= 0.2, (x) => x >= 0.08),
      insight: stats.operatingMargin == null ? 'Operating margin not available.' : `Core operations earn a ${pct(stats.operatingMargin)} margin before interest and tax.`,
    },
    cashFlow: {
      key: 'cashFlow',
      value: ocf,
      secondary: fcf,
      rating: ocf == null ? 'na' : ocf > 0 && (fcf ?? 0) > 0 ? 'good' : ocf > 0 ? 'fair' : 'weak',
      insight:
        ocf == null
          ? 'Cash flow data not available.'
          : ocf <= 0
            ? 'Operating cash flow was negative: the business consumed cash.'
            : fcf != null && fcf < 0
              ? 'Operations generate cash, but heavy capital spending left free cash flow negative.'
              : cashConversion != null
                ? `Converted ${pct(cashConversion)} of net profit into operating cash${fcf != null ? ' and generated positive free cash flow' : ''}.`
                : 'Generates positive operating cash flow.',
    },
  };

  // ── strengths & risks (data-driven only) ──
  const strengths: string[] = [];
  const risks: string[] = [];

  if (revCagr != null && revCagr >= 0.1) strengths.push(`Consistent revenue growth of ${pct(revCagr)} a year over ${years3} years.`);
  if (npCagr != null && npCagr >= 0.1) strengths.push(`Net profit compounding at ${pct(npCagr)} a year.`);
  if (roe != null && roe >= 0.15) strengths.push(`High return on equity (${pct(roe)}).`);
  if (debtToEquity != null && debtToEquity <= 0.3) strengths.push('Low debt gives financial flexibility.');
  if (cashConversion != null && cashConversion >= 1) strengths.push('Profits are fully backed by operating cash flow.');
  if (netMargin != null && netMargin >= 0.2) strengths.push(`Strong net margin of ${pct(netMargin)}.`);

  if (revYoy != null && revYoy < 0) risks.push(`Revenue fell ${pct(Math.abs(revYoy))} in the latest year.`);
  if (npYoy != null && npYoy < 0 && (latest?.netIncome ?? 0) > 0) risks.push(`Net profit declined ${pct(Math.abs(npYoy))} in the latest year.`);
  if (latest?.netIncome != null && latest.netIncome <= 0) risks.push('The company is currently loss-making.');
  if (debtToEquity != null && debtToEquity > 1) risks.push(`High leverage: debt is ${debtToEquity.toFixed(2)}× equity, which raises risk if profits fall or interest rates rise.`);
  const deBase = base3?.totalDebt != null && base3?.equity ? base3.totalDebt / base3.equity : null;
  if (!isFinancialSector && computedDe != null && deBase != null && computedDe > deBase * 1.3 && computedDe > 0.5)
    risks.push('Debt has been rising faster than equity over the last few years.');
  if (fcf != null && fcf < 0) risks.push('Negative free cash flow: capital spending exceeds the cash the business generates.');
  if (cashConversion != null && cashConversion < 0.6) risks.push('Operating cash flow is well below reported profit, so earnings quality deserves a closer look.');
  if (stats.peRatio != null && stats.peRatio > 50) risks.push(`A P/E above 50 (${stats.peRatio.toFixed(1)}) leaves little room for disappointment if growth slows.`);
  const prevMargin = prev?.netIncome != null && prev?.revenue ? prev.netIncome / prev.revenue : null;
  const lastMargin = latest?.netIncome != null && latest?.revenue ? latest.netIncome / latest.revenue : null;
  if (prevMargin != null && lastMargin != null && prevMargin > 0 && lastMargin < prevMargin * 0.8)
    risks.push('Profit margins contracted noticeably in the latest year.');
  if (stats.beta != null && stats.beta > 1.5) risks.push(`High volatility: the stock has historically moved ${stats.beta.toFixed(1)}× as much as the market.`);
  if (history.length < 3) risks.push('Limited financial history available, so treat growth figures with caution.');

  // ── completeness ──
  const missing: string[] = [];
  if (quote.price == null) missing.push('current price');
  if (history.length < 3) missing.push('3+ years of financial statements');
  if (latest?.revenue == null) missing.push('revenue');
  if (latest?.netIncome == null) missing.push('net profit');
  if (stats.peRatio == null && stats.eps == null) missing.push('earnings ratios');
  const dataComplete = missing.length === 0 && score != null;

  return {
    metrics,
    score,
    scoreLabel,
    categories,
    components,
    health,
    strengths,
    risks,
    isFinancialSector,
    dataComplete,
    missing,
    latestYear: latest,
    history,
  };
}
