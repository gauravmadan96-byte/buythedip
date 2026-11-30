/**
 * Offline classes: EDIT THIS FILE with your real course details.
 *
 * Anything left as `null` is shown on the site as "Ask us" so the page
 * never displays invented fees, schedules, addresses or faculty.
 * Course structured data (Google rich results) is only added once
 * name, duration and fee are all filled in.
 */
export const offlineCourse = {
  name: 'Offline Stock Market Course',
  location: null as string | null, // e.g. "Sector 17, Chandigarh"
  duration: null as string | null, // e.g. "4 weeks · 3 classes a week"
  batchTimings: null as string | null, // e.g. "Weekday evenings and weekend batches"
  fee: null as string | null, // e.g. "₹9,999 (incl. GST)"
  language: null as string | null, // e.g. "Hindi and English"
  nextBatch: null as string | null, // e.g. "Starts 15 January 2027"
  instructors: [] as { name: string; bio: string }[], // only real people
};

export const curriculum = [
  {
    title: 'Stock market foundations',
    desc: 'How exchanges, brokers, demat accounts and orders work; reading a stock quote; indices like Nifty 50 and Sensex.',
  },
  {
    title: 'Fundamental analysis',
    desc: 'Reading financial statements; growth, profitability and debt ratios; P/E, P/B, ROE and ROCE; judging valuation.',
  },
  {
    title: 'Technical analysis',
    desc: 'Candlestick charts, trends, moving averages, RSI, MACD, Bollinger Bands, volume and support and resistance.',
  },
  {
    title: 'Chart patterns & price action',
    desc: 'Common candlestick and chart patterns, breakouts, and using multiple timeframes.',
  },
  {
    title: 'Risk management',
    desc: 'Position sizing, stop-losses, diversification and building a written trading or investing plan.',
  },
  {
    title: 'Trading psychology & practice',
    desc: 'Handling fear and greed, keeping a journal, and applying everything on live market charts.',
  },
];

export const highlights = [
  { title: 'Structured curriculum', desc: 'A step-by-step path from market basics to analysing stocks on your own.' },
  { title: 'Live market practice', desc: 'Apply each concept on real charts and real company financials during class.' },
  { title: 'Instructor guidance', desc: 'Ask questions as they come up and get feedback on your own analysis.' },
  { title: 'Tools you can keep using', desc: 'Practise with our free fundamental and technical analysis tools during and after the course.' },
];

export const classroomBenefits = [
  'Face-to-face explanations make difficult concepts click faster than videos alone.',
  'A fixed schedule keeps you consistent and accountable.',
  'Learning alongside others exposes you to different questions and perspectives.',
  'Immediate correction of mistakes before they become expensive habits.',
];
