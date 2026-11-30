/**
 * Plain-language explanations shown next to every metric
 * (fundamental report, technical page and PDF).
 */

export const fundamentalGlossary = {
  revenueGrowth: {
    label: 'Revenue growth',
    what: 'How fast the company’s sales are increasing. We show the latest year-on-year change and the average yearly growth (CAGR) over the last 3 years.',
    why: 'Steady revenue growth shows that demand for the company’s products is rising. Growth of 10%+ a year is generally strong.',
  },
  profitGrowth: {
    label: 'Net profit growth',
    what: 'How fast the profit left after all expenses, interest and tax is growing.',
    why: 'Profits drive long-term share prices. Profit growing faster than revenue usually means the business is becoming more efficient.',
  },
  eps: {
    label: 'EPS (earnings per share)',
    what: 'Net profit divided by the number of shares: the profit “owned” by each share.',
    why: 'A rising EPS over time is a sign of a growing business. It is also used to calculate the P/E ratio.',
  },
  pe: {
    label: 'P/E ratio',
    what: 'Share price divided by EPS. It tells you how many years of current profits you are paying for.',
    why: 'A high P/E means the market expects strong future growth; a low P/E can mean good value or low expectations. Compare it with similar companies in the same sector.',
  },
  pb: {
    label: 'P/B ratio',
    what: 'Share price divided by book value (net assets) per share.',
    why: 'Useful for asset-heavy businesses like banks. A P/B below 1 means the stock trades below its accounting net worth.',
  },
  roe: {
    label: 'ROE (return on equity)',
    what: 'Net profit as a percentage of shareholders’ money (equity).',
    why: 'Shows how well management turns shareholders’ capital into profit. Above 15% is generally considered good.',
  },
  roce: {
    label: 'ROCE (return on capital employed)',
    what: 'Operating profit (EBIT) as a percentage of all long-term capital: equity plus debt.',
    why: 'Measures how efficiently the whole business uses its capital, regardless of how it is financed. Above 15% is good. Not meaningful for banks and insurers.',
  },
  debtToEquity: {
    label: 'Debt-to-equity',
    what: 'Total borrowings divided by shareholders’ equity.',
    why: 'Shows how much the company relies on debt. Below 0.5 is conservative; above 1 means more debt than equity, which adds risk when profits fall. Not meaningful for banks.',
  },
  dividendYield: {
    label: 'Dividend yield',
    what: 'Yearly dividend per share as a percentage of the share price.',
    why: 'The cash return you receive just for holding the stock. Growth companies often pay little or no dividend and reinvest profits instead.',
  },
  netMargin: {
    label: 'Net profit margin',
    what: 'Net profit as a percentage of revenue: how much of every ₹100 or $100 of sales becomes profit.',
    why: 'Higher margins mean pricing power or efficiency. Compare within the same industry, as margins differ widely between sectors.',
  },
  operatingMargin: {
    label: 'Operating margin',
    what: 'Operating profit as a percentage of revenue, before interest and tax.',
    why: 'Shows the profitability of the core business, unaffected by how it is financed.',
  },
  cashFlow: {
    label: 'Cash flow',
    what: 'Operating cash flow is the cash the business actually generates. Free cash flow is what remains after capital spending on plants, equipment, etc.',
    why: 'Profits can be shaped by accounting choices; cash is harder to fake. Healthy companies turn most of their profit into operating cash.',
  },
  score: {
    label: 'Fundamental score',
    what: 'Our score out of 100 combining growth, profitability, financial health and valuation, each worth 25 points.',
    why: 'A quick summary, not a buy or sell signal. Always read the individual metrics and the risks.',
  },
} as const;

export const technicalGlossary = {
  candlestick: {
    label: 'Candlestick chart',
    what: 'Each candle shows the open, high, low and close for one period. Green candles closed higher than they opened; red candles closed lower.',
  },
  rsi: {
    label: 'RSI (14)',
    what: 'Relative Strength Index measures the speed of recent price moves on a 0–100 scale. Above 70 is “overbought” (the rise may be stretched); below 30 is “oversold” (the fall may be stretched).',
  },
  macd: {
    label: 'MACD',
    what: 'Moving Average Convergence Divergence compares a 12-period and a 26-period EMA. When the MACD line crosses above its 9-period signal line, momentum is turning up; crossing below means momentum is weakening.',
  },
  sma: {
    label: 'SMA 20 / 50 / 200',
    what: 'Simple moving averages smooth the price over 20, 50 and 200 periods. Price above the 200 SMA is often read as a long-term uptrend; the 20 and 50 show the short and medium term.',
  },
  ema: {
    label: 'EMA 20',
    what: 'An exponential moving average gives more weight to recent prices, so it reacts faster than an SMA of the same length.',
  },
  bollinger: {
    label: 'Bollinger Bands (20, 2)',
    what: 'A band two standard deviations above and below the 20 SMA. Price near the upper band is relatively high versus recent history; a narrow band often comes before a big move.',
  },
  volume: {
    label: 'Volume',
    what: 'The number of shares traded. Price moves on higher-than-average volume are considered more significant.',
  },
  supportResistance: {
    label: 'Support & resistance',
    what: 'Support is a price zone where buying has repeatedly stopped falls; resistance is where selling has repeatedly stopped rises. We find them from recent swing highs and lows.',
  },
  trend: {
    label: 'Trend',
    what: 'The overall direction, based on where the price sits relative to its moving averages and whether those averages are rising or falling.',
  },
} as const;
