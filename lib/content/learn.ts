/**
 * Learn hub topics. Each becomes /learn/<slug>.
 * Guide text lives in guides.ts. `published: false` → noindex and left
 * out of sitemap-education.xml.
 * Update dateModified when you edit a guide.
 */

export type LearnTopic = {
  slug: string;
  title: string;
  /** Short card / meta description (≤ 160 chars). */
  description: string;
  /** Questions this guide will answer — drives H2s and target keywords. */
  questions: string[];
  /** Free tool to link to from this guide. */
  relatedTool?: '/fundamental-analysis' | '/technical-analysis';
  published: boolean;
  datePublished?: string;
  dateModified?: string;
};

export const learnTopics: LearnTopic[] = [
  {
    slug: 'stock-market-basics',
    title: 'Stock Market Basics for Beginners',
    description:
      'What shares are, how stock exchanges work, how prices move and how to place your first order, explained in plain language.',
    questions: ['What is the stock market?', 'How do stock prices move?', 'How do I start investing?'],
    published: true,
    datePublished: '2026-12-01',
  },
  {
    slug: 'fundamental-analysis',
    title: 'Fundamental Analysis Explained',
    description:
      'How to analyse a company’s business and financial statements, and how to calculate and read P/E, P/B, ROE, ROCE and debt-to-equity.',
    questions: ['What is fundamental analysis?', 'How to analyse stocks?', 'How to calculate P/E ratio?'],
    relatedTool: '/fundamental-analysis',
    published: true,
    datePublished: '2026-12-01',
  },
  {
    slug: 'technical-analysis',
    title: 'Technical Analysis Explained',
    description:
      'How to read price charts, trends, RSI, MACD and moving averages, and how to find support and resistance levels.',
    questions: [
      'What is technical analysis?',
      'RSI indicator explained',
      'MACD indicator explained',
      'How to identify support and resistance?',
    ],
    relatedTool: '/technical-analysis',
    published: true,
    datePublished: '2026-12-01',
  },
  {
    slug: 'candlestick-patterns',
    title: 'How to Read Candlestick Charts',
    description:
      'What each part of a candlestick means and the common reversal and continuation patterns traders watch for.',
    questions: ['How to read candlestick charts?', 'Which candlestick patterns matter?'],
    relatedTool: '/technical-analysis',
    published: true,
    datePublished: '2026-12-01',
  },
  {
    slug: 'risk-management',
    title: 'Risk Management for Investors and Traders',
    description:
      'Position sizing, stop-losses, diversification and the habits that protect your capital when the market goes against you.',
    questions: ['How much should I risk per trade?', 'How do stop-losses work?'],
    published: true,
    datePublished: '2026-12-01',
  },
  {
    slug: 'trading-psychology',
    title: 'Trading Psychology',
    description:
      'Why fear, greed and overconfidence cost investors money, and practical ways to make calmer, rule-based decisions.',
    questions: ['How do emotions affect trading?', 'How to stay disciplined?'],
    published: true,
    datePublished: '2026-12-01',
  },
  {
    slug: 'long-term-investing',
    title: 'Long-Term Investing',
    description:
      'Compounding, buying quality businesses, staying invested through market dips and reviewing your portfolio.',
    questions: ['Why invest for the long term?', 'How does compounding work?'],
    relatedTool: '/fundamental-analysis',
    published: true,
    datePublished: '2026-12-01',
  },
];

export function getLearnTopic(slug: string) {
  return learnTopics.find((t) => t.slug === slug);
}
