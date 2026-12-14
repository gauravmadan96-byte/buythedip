/**
 * "Ask about this stock": rules that keep the assistant educational.
 *
 * - Preset questions are answered straight from the report data (no AI, no cost).
 * - Requests for advice, tips, targets or predictions are always declined.
 * - Pure functions, unit-tested in tests/assistant.test.ts.
 */
import type { FundamentalReport } from '../analysis/fundamental';
import { formatLarge, formatPct } from '../format';
import type { CompanyData } from '../market/types';

export const INTENTS = {
  business: 'What does this company do?',
  growth: 'Is the business growing?',
  profit: 'Is it profitable?',
  debt: 'Does it have too much debt?',
  cash: 'Do profits turn into real cash?',
  valuation: 'Is the share price expensive?',
  dividend: 'Does it pay dividends?',
  risks: 'What could go wrong?',
} as const;

export type Intent = keyof typeof INTENTS;

export type Answer = { text: string; learn?: { label: string; href: string }; kind: 'data' | 'refusal' | 'ai' | 'help' };

/** Requests for advice, tips, timing or price predictions (English, Hindi and Hinglish). */
const ADVICE_PATTERNS = [
  /\b(should|shall|can|could|would) i (buy|sell|hold|invest|enter|exit|add|average|book)/i,
  /\b(buy|sell)\b.*\?|\b(buy|sell|hold) (it|this|now|today|or)\b/i,
  /\b(target|stop ?loss|sl|entry|exit) (price|level|for)\b/i,
  /\b(price )?target\b/i,
  /\b(tip|tips|call|calls|intraday|multibagger|jackpot|sure ?shot|tomorrow|next week|next month)\b/i,
  /\b(will|going to|gonna) (go|rise|fall|crash|double|jump|move)\b/i,
  /\b(predict|prediction|forecast|expected price|fair value of the share price)\b/i,
  /\b(good|right|best) (time|stock|share) to (buy|invest|sell)\b/i,
  /\b(kharid|khareed|kharidu|kharidna|bech|bechu|bechna|lagau|lagaun|paisa lagana)\w*/i,
  /(खरीद|बेच|टारगेट|टिप|कल का भाव|लगाऊँ|लगाऊं)/,
];

export function isAdviceRequest(q: string): boolean {
  return ADVICE_PATTERNS.some((re) => re.test(q));
}

export const REFUSAL: Answer = {
  kind: 'refusal',
  text: 'I can’t tell you whether to buy, sell or hold, or predict where the price will go. Nobody can do that reliably, and it isn’t something we offer. What I can do is help you understand the business: try asking about its growth, profits, debt, cash flow, valuation or risks, so you can make your own decision.',
  learn: { label: 'How to analyse a stock yourself', href: '/learn/fundamental-analysis' },
};

const KEYWORDS: [Intent, RegExp][] = [
  ['business', /(what (does|do) (it|they|the company) (do|make|sell)|business|kya karti|kaam|products?|segment|कारोबार|क्या करती)/i],
  ['debt', /(debt|loan|borrow|leverage|karz|karza|कर्ज़|कर्ज|liabilit)/i],
  ['cash', /(cash|free cash|fcf|ocf|नकदी|nakdi)/i],
  ['dividend', /(dividend|payout|लाभांश|डिविडेंड)/i],
  ['valuation', /(p\/?e|p\/?b|valuation|expensive|cheap|overvalued|undervalued|mehnga|sasta|महँगा|महंगा|सस्ता|price (is )?(high|low))/i],
  ['growth', /(grow|growth|revenue|sales|badh|बढ़|बढ|cagr)/i],
  ['profit', /(profit|margin|earn|eps|roe|roce|munafa|मुनाफ़ा|मुनाफा|loss.?making)/i],
  ['risks', /(risk|danger|worry|concern|wrong|weak|jokhim|जोखिम|problem)/i],
];

export function classify(q: string): Intent | null {
  for (const [intent, re] of KEYWORDS) if (re.test(q)) return intent;
  return null;
}

const join = (parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ');

/** Report insights start with a verb ("Has 0.44 of debt…"); give them a subject. */
export function withSubject(name: string, insight: string): string {
  if (/^Practically /.test(insight)) return `${name} is ${insight.charAt(0).toLowerCase()}${insight.slice(1)}`;
  if (/^(Has|Earns|Keeps|Generates|Converted|Pays)\b/.test(insight)) return `${name} ${insight.charAt(0).toLowerCase()}${insight.slice(1)}`;
  return insight;
}

/** Plain-language answer to a preset question, built only from reported data. */
export function answerIntent(intent: Intent, company: CompanyData, report: FundamentalReport): Answer {
  const { quote, profile, stats } = company;
  const name = quote.name;
  const fcur = company.financialCurrency ?? quote.currency;
  const m = report.metrics;
  const latest = report.latestYear;
  const years = report.history.length;

  switch (intent) {
    case 'business': {
      const desc = profile.description ? profile.description.split(/(?<=\.)\s/).slice(0, 2).join(' ') : null;
      return {
        kind: 'data',
        text: join([
          desc ?? `${name} is listed on ${quote.exchange}.`,
          profile.sector && `It is classified in the ${profile.sector} sector${profile.industry ? ` (${profile.industry})` : ''}.`,
          'Before investing, make sure you could explain in one sentence how it makes money.',
        ]),
        learn: { label: 'Why understanding the business comes first', href: '/learn/fundamental-analysis' },
      };
    }
    case 'growth':
      return {
        kind: 'data',
        text:
          m.revenueGrowth.value == null
            ? `There isn’t enough annual data to judge ${name}’s growth reliably.`
            : join([
                m.revenueGrowth.insight,
                m.profitGrowth.value != null && m.profitGrowth.insight,
                m.revenueGrowth.secondary != null &&
                  (m.revenueGrowth.secondary >= 0.1
                    ? 'Growth of 10% or more a year is generally considered strong.'
                    : m.revenueGrowth.secondary >= 0.03
                      ? 'That is modest growth; check whether the industry itself is growing faster.'
                      : 'Growth has been slow; look for the reason in the company’s annual report.'),
              ]),
        learn: { label: 'Reading revenue and profit growth', href: '/learn/fundamental-analysis' },
      };
    case 'profit':
      return {
        kind: 'data',
        text: join([
          latest?.netIncome != null &&
            (latest.netIncome > 0
              ? `Yes. ${name} reported a net profit of ${formatLarge(latest.netIncome, fcur)} in its latest financial year.`
              : `No. ${name} reported a net loss of ${formatLarge(Math.abs(latest.netIncome), fcur)} in its latest financial year.`),
          m.netMargin.value != null && `It keeps ${formatPct(m.netMargin.value)} of its revenue as profit.`,
          m.roe.value != null && `Its return on equity is ${formatPct(m.roe.value)}${m.roe.value >= 0.15 ? ', which is strong' : m.roe.value >= 0.08 ? ', which is moderate' : ', which is weak'}.`,
        ]) || 'Profit data isn’t available for this company.',
        learn: { label: 'What ROE and margins tell you', href: '/learn/fundamental-analysis' },
      };
    case 'debt':
      return {
        kind: 'data',
        text: report.isFinancialSector
          ? `${name} is a financial company. Borrowing and lending is its core business, so the usual debt-to-equity test doesn’t apply. For banks, investors look at capital adequacy and bad-loan ratios in the annual report instead.`
          : m.debtToEquity.value == null
            ? 'Debt data isn’t available for this company.'
            : join([
                withSubject(name, m.debtToEquity.insight),
                m.debtToEquity.value <= 0.5
                  ? 'Below 0.5 is generally considered conservative.'
                  : m.debtToEquity.value <= 1
                    ? 'That is moderate. It’s worth checking whether profits comfortably cover interest payments.'
                    : 'Above 1 means it owes more than shareholders have invested, which adds risk if profits fall.',
              ]),
        learn: { label: 'Debt and why it matters', href: '/learn/fundamental-analysis' },
      };
    case 'cash':
      return {
        kind: 'data',
        text: join([
          withSubject(name, m.cashFlow.insight),
          m.cashFlow.value != null && `Operating cash flow in the latest year was ${formatLarge(m.cashFlow.value, fcur)}${m.cashFlow.secondary != null ? ` and free cash flow was ${formatLarge(m.cashFlow.secondary, fcur)}` : ''}.`,
          'Profits can be shaped by accounting choices; cash is much harder to fake.',
        ]),
        learn: { label: 'Cash flow explained', href: '/learn/fundamental-analysis' },
      };
    case 'valuation':
      return {
        kind: 'data',
        text:
          stats.peRatio == null && stats.pbRatio == null
            ? 'Valuation ratios aren’t available, often because the company is loss-making.'
            : join([
                m.pe.value != null && m.pe.insight,
                m.pb.value != null && m.pb.insight,
                'Whether a valuation is reasonable depends on how fast the company is growing and how similar companies are priced. Compare it with peers in the same industry rather than judging the number alone.',
              ]),
        learn: { label: 'How to read the P/E ratio', href: '/learn/fundamental-analysis' },
      };
    case 'dividend':
      return {
        kind: 'data',
        text: join([
          withSubject(name, m.dividendYield.insight),
          stats.dividendYield != null && stats.dividendYield > 0 && 'Dividends are a share of profits paid to shareholders, and they can be cut if profits fall.',
          (stats.dividendYield == null || stats.dividendYield === 0) && 'Companies that don’t pay dividends often reinvest their profits to grow.',
        ]),
      };
    case 'risks':
      return {
        kind: 'data',
        text: join([
          report.risks.length ? `From the financial data: ${report.risks.slice(0, 4).join(' ')}` : 'The financial data doesn’t show any major red flags.',
          'Risks like competition, regulation and management decisions don’t show up in the numbers, so read the latest annual report as well.',
          years < 3 && 'Note that only limited history is available.',
        ]),
        learn: { label: 'Managing risk as an investor', href: '/learn/risk-management' },
      };
  }
}

export const HELP: Answer = {
  kind: 'help',
  text: 'I can explain this company’s business, growth, profits, debt, cash flow, valuation, dividends and risks using its reported numbers. Pick one of the questions above, or ask in your own words.',
};

/** Context sent to the AI model: only facts from the report. */
export function aiContext(company: CompanyData, report: FundamentalReport) {
  const m = report.metrics;
  return {
    company: company.quote.name,
    symbol: company.quote.symbol,
    exchange: company.quote.exchange,
    sector: company.profile.sector,
    industry: company.profile.industry,
    description: company.profile.description?.slice(0, 900),
    currency: company.financialCurrency ?? company.quote.currency,
    score: report.score,
    scoreLabel: report.scoreLabel,
    health: report.health,
    metrics: Object.fromEntries(Object.entries(m).map(([k, v]) => [k, { value: v.value, secondary: v.secondary ?? null, rating: v.rating, insight: v.insight }])),
    strengths: report.strengths,
    risks: report.risks,
    annual: report.history.map((h) => ({ fy: h.fiscalYearEnd, revenue: h.revenue, netIncome: h.netIncome, operatingCashFlow: h.operatingCashFlow, totalDebt: h.totalDebt })),
    isFinancialSector: report.isFinancialSector,
  };
}

export const AI_SYSTEM_PROMPT = `You are the "Ask about this stock" helper on Buuy The Dip, an investor-education website in India. Your job is to help beginners understand a company's business and financial numbers.

Rules you must always follow:
- Use only the facts in the JSON context. If the answer isn't in it, say you don't have that data and suggest the company's annual report.
- Never recommend buying, selling, holding, accumulating or avoiding the stock. Never give price targets, entry or exit levels, stop-losses, predictions or forecasts of the share price, or say whether now is a good time. If asked, politely say you can't help with that and offer to explain the numbers instead.
- Do not compare the stock as a better or worse investment than another stock.
- Explain in plain, friendly language for a beginner, in at most 120 words. If the user writes in Hindi or Hinglish, reply in the same style.
- Mention a specific number from the context when it helps understanding.
- End with one short suggestion of what to look at next (a metric, the annual report, or a guide on this website).`;
