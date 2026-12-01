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
    title: 'Invest Safely: Free Stock Analysis & Investing Education',
    description:
      'Understand what you own before you invest. Free plain-language analysis of any NSE, BSE or US stock, beginner guides and offline investing classes. No tips, no sign-up.',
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
  offline: {
    path: '/offline-stock-market-classes',
    title: 'Offline Stock Market Classes',
    description:
      'Offline classes for beginners who want to invest safely: understand companies, read financial numbers and manage risk, with an instructor. No tips, no shortcuts.',
    indexable: true, // flip to false if you'd rather hide it until course details are final
    changeFrequency: 'monthly',
    priority: 0.8,
    lastModified: '2026-12-01',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us',
    description:
      'Get in touch with Buy The Dip about our free stock analysis tools, learning resources or offline stock market classes, by form or WhatsApp.',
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
