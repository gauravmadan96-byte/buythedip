/**
 * Schema.org JSON-LD builders. Only accurate, eligible data —
 * no ratings, reviews, prices or addresses unless they are real.
 */
import { mentor } from './content/academy';
import { absoluteUrl, site } from './site';

export type Crumb = { name: string; path: string };

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    // EducationalOrganization is a subtype of Organization — fits a
    // stock market education provider.
    '@type': 'EducationalOrganization',
    '@id': orgId,
    name: site.name,
    url: site.url,
    logo: absoluteUrl(site.logo),
    description: site.description,
    ...(site.contact.email && { email: site.contact.email }),
    ...(site.contact.phone && { telephone: site.contact.phone }),
    ...(site.social.length > 0 && { sameAs: site.social }),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: site.language,
    publisher: { '@id': orgId },
    // Sitelinks search box: points at the fundamental analysis search.
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${absoluteUrl('/fundamental-analysis')}?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function webPageSchema(opts: { name: string; description: string; path: string; crumbs?: Crumb[] }) {
  const url = absoluteUrl(opts.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: site.language,
    isPartOf: { '@id': websiteId },
    publisher: { '@id': orgId },
    ...(opts.crumbs && { breadcrumb: breadcrumbSchema(opts.crumbs) }),
  };
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** For /learn/* guides. */
export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: url,
    url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    inLanguage: site.language,
    author: { '@id': orgId },
    publisher: { '@id': orgId },
    ...(opts.image && { image: absoluteUrl(opts.image) }),
  };
}

/**
 * For the offline classes page. Course rich results need
 * real course details — only call this once name/description are final.
 */
export function courseSchema(opts: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { '@id': orgId, '@type': 'EducationalOrganization', name: site.name, sameAs: site.url },
    instructor: { '@type': 'Person', name: mentor.name },
  };
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${site.url}/#ritesh-agarwal`,
    name: mentor.name,
    jobTitle: mentor.role,
    description: mentor.bio[0],
    url: absoluteUrl('/about'),
    ...(mentor.photo && { image: absoluteUrl(mentor.photo) }),
    worksFor: { '@id': orgId },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
