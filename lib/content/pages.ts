/**
 * Registry of static public pages. `indexable` controls both the
 * robots meta tag and inclusion in sitemap-pages.xml.
 *
 * Rule: set indexable: true only once a page has real, finished
 * content. Placeholder shells stay noindex so Google never sees
 * thin pages.
 */

export type StaticPage = {
  path: string;
  title: string;
  description: string;
  indexable: boolean;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: number;
  lastModified: string; // ISO date — update when content changes
};

export const staticPages = {
  home: {
    path: '/',
    title: 'Trading & Investing Academy in Dhanbad by Ritesh Kumar',
    description:
      'Learn trading with discipline at Buuy The Dip. A four-month trading & investing programme by Ritesh Kumar, NISM Series XV certified with 10+ years of trading experience. Book your free counselling session.',
    indexable: true,
    changeFrequency: 'weekly',
    priority: 1,
    lastModified: '2026-12-01',
  },
  fundamental: {
    path: '/fundamental-analysis',
    title: 'Free Fundamental Stock Analysis Tool',
    description:
      'Search any stock and get a free fundamental analysis: revenue and profit growth, P/E, P/B, ROE, debt-to-equity, margins, cash flow and a score out of 100.',
    indexable: true,
    changeFrequency: 'weekly',
    priority: 0.9,
    lastModified: '2026-12-01',
  },
  technical: {
    path: '/technical-analysis',
    title: 'Free Technical Stock Analysis & Charts',
    description:
      'Interactive candlestick charts with RSI, MACD, moving averages, Bollinger Bands, volume, and support and resistance levels, each explained for beginners.',
    indexable: true,
    changeFrequency: 'weekly',
    priority: 0.9,
    lastModified: '2026-12-01',
  },
  start: {
    path: '/start-here',
    title: 'Start Investing Safely: A Beginner’s Roadmap',
    description:
      'Opened a demat account but never invested? A step-by-step roadmap to your first investment: what to learn, how to check a company and the mistakes to avoid.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.9,
    lastModified: '2026-12-01',
  },
  learn: {
    path: '/learn',
    title: 'Learn the Stock Market: Free Guides for Beginners',
    description:
      'Free stock market guides covering the basics, fundamental analysis, technical analysis, candlestick patterns, risk management, trading psychology and long-term investing.',
    indexable: true,
    changeFrequency: 'weekly',
    priority: 0.8,
    lastModified: '2026-12-01',
  },
  courses: {
    path: '/courses',
    title: 'Four-Month Trading & Investing Programme',
    description:
      'A four-month trading and investing programme: 24 live classes, five core modules and two months of practical mentorship with Ritesh Kumar. From market basics to your own trading plan. Book your free counselling session.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.9,
    lastModified: '2026-12-01',
  },
  positionSize: {
    path: '/position-size-calculator',
    title: 'Position Size & Risk Calculator',
    description:
      'Free position size calculator for Indian stocks. Enter capital, risk %, entry and stop-loss to see how many shares to buy, your maximum loss and risk-reward.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.7,
    lastModified: '2026-12-02',
  },
  about: {
    path: '/about',
    title: 'About Ritesh Kumar & Buuy The Dip',
    description:
      'Meet Ritesh Kumar, NISM Series XV certified mentor with 10+ years of trading experience who has trained thousands of students, and the philosophy behind Buuy The Dip Academy.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.8,
    lastModified: '2026-12-01',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us',
    description:
      'Get in touch with Buuy The Dip Academy about the mentorship program, batches and free counselling sessions, by form or WhatsApp.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.5,
    lastModified: '2026-12-01',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description: 'How Buuy The Dip collects, uses and protects the personal information you share through our forms, report downloads and website.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.2,
    lastModified: '2026-12-01',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Use',
    description: 'The terms that apply when you use the Buuy The Dip website, free stock analysis tools, reports and learning content.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.2,
    lastModified: '2026-12-01',
  },
  disclaimer: {
    path: '/disclaimer',
    title: 'Disclaimer',
    description: 'Buuy The Dip provides educational stock analysis tools and content only. Read our full investment and data disclaimer.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.2,
    lastModified: '2026-12-01',
  },
} satisfies Record<string, StaticPage>;
