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
    title: 'Trading & Investing Academy by Ritesh Agarwal',
    description:
      'Learn trading with discipline at Buy The Dip. A structured, practical mentorship program by Ritesh Agarwal, NISM-certified mentor with 10+ years of trading experience. Book a free demo class.',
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
    title: 'Trading & Investing Mentorship Program',
    description:
      'A structured, practical trading course with live-market practice and mentorship by Ritesh Agarwal. Six modules from market basics to your own trading plan. Book a free demo class.',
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
    title: 'About Ritesh Agarwal & Buy The Dip',
    description:
      'Meet Ritesh Agarwal, NISM-certified mentor with 10+ years of trading experience who has trained thousands of students, and the philosophy behind Buy The Dip Academy.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.8,
    lastModified: '2026-12-01',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us',
    description:
      'Get in touch with Buy The Dip Academy about the mentorship program, batches, fees and free demo classes, by form or WhatsApp.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.5,
    lastModified: '2026-12-01',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description: 'How Buy The Dip collects, uses and protects the personal information you share through our forms, report downloads and website.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.2,
    lastModified: '2026-12-01',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Use',
    description: 'The terms that apply when you use the Buy The Dip website, free stock analysis tools, reports and learning content.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.2,
    lastModified: '2026-12-01',
  },
  disclaimer: {
    path: '/disclaimer',
    title: 'Disclaimer',
    description: 'Buy The Dip provides educational stock analysis tools and content only. Read our full investment and data disclaimer.',
    indexable: true,
    changeFrequency: 'monthly',
    priority: 0.2,
    lastModified: '2026-12-01',
  },
} satisfies Record<string, StaticPage>;
