import { absoluteUrl } from './site';
import { staticPages } from './content/pages';
import { learnTopics } from './content/learn';
import { guidesHi } from './content/guides-hi';
import { curatedWithSlugs } from './content/stocks';

export type SitemapEntry = {
  path: string;
  lastModified?: string;
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority?: number;
};

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Only canonical, indexable, finished pages belong in these lists. */
export const sitemapSources: Record<string, () => SitemapEntry[]> = {
  'sitemap-pages.xml': () =>
    Object.values(staticPages)
      .filter((p) => p.indexable)
      .map((p) => ({
        path: p.path,
        lastModified: p.lastModified,
        changeFrequency: p.changeFrequency,
        priority: p.priority,
      }))
      .concat([{ path: '/hi/start-here', lastModified: staticPages.start.lastModified, changeFrequency: 'monthly', priority: 0.8 }]),

  'sitemap-education.xml': () =>
    learnTopics
      .filter((t) => t.published)
      .map((t) => ({
        path: `/learn/${t.slug}`,
        lastModified: t.dateModified ?? t.datePublished,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }))
      .concat(
        Object.keys(guidesHi).map((slug) => ({
          path: `/hi/learn/${slug}`,
          lastModified: learnTopics.find((t) => t.slug === slug)?.dateModified ?? learnTopics.find((t) => t.slug === slug)?.datePublished,
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        })),
      ),

  'sitemap-stocks.xml': () =>
    // Pages re-check data completeness at render time and noindex themselves if incomplete.
    curatedWithSlugs.flatMap((s) => [
      { path: `/fundamental-analysis/${s.slug}`, changeFrequency: 'weekly' as const, priority: 0.7 },
      { path: `/technical-analysis/${s.slug}`, changeFrequency: 'daily' as const, priority: 0.6 },
    ]),

  // 'sitemap-blog.xml': add when a blog exists.
};

export function urlsetXml(entries: SitemapEntry[]) {
  const urls = entries
    .map((e) =>
      [
        '  <url>',
        `    <loc>${esc(absoluteUrl(e.path))}</loc>`,
        e.lastModified && `    <lastmod>${e.lastModified}</lastmod>`,
        e.changeFrequency && `    <changefreq>${e.changeFrequency}</changefreq>`,
        e.priority !== undefined && `    <priority>${e.priority.toFixed(1)}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function sitemapIndexXml() {
  const today = new Date().toISOString().slice(0, 10);
  const items = Object.entries(sitemapSources)
    .filter(([, fn]) => fn().length > 0) // skip empty sitemaps
    .map(([file, fn]) => {
      const dates = fn()
        .map((e) => e.lastModified)
        .filter(Boolean)
        .sort();
      const lastmod = dates[dates.length - 1] ?? today;
      return `  <sitemap>\n    <loc>${esc(absoluteUrl(`/${file}`))}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

export function xmlResponse(xml: string) {
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
