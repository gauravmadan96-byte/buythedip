import type { Metadata } from 'next';
import { absoluteUrl, site } from './site';

type PageSeo = {
  /** Page title without the brand suffix (the layout template adds " | Buy The Dip"). */
  title: string;
  /** 140–160 characters, unique per page. */
  description: string;
  /** Site path, e.g. "/fundamental-analysis". Used for the canonical URL. */
  path: string;
  /** Set false for pages that are not ready / thin (adds noindex, follow). */
  index?: boolean;
  /** Optional custom share image (absolute or site path). */
  image?: string;
  /** "article" for learn guides, "website" otherwise. */
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  /** Use the title exactly as given, without the brand suffix. */
  absoluteTitle?: boolean;
  /** hreflang alternates, e.g. { en: '/start-here', hi: '/hi/start-here' }. */
  languages?: Record<string, string>;
  /** Page language for Open Graph locale. */
  lang?: 'en' | 'hi';
};

/**
 * Builds complete, unique metadata for a page: title, description,
 * canonical, robots, Open Graph and Twitter/X card.
 */
export function buildMetadata({
  title,
  description,
  path,
  index = true,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
  languages,
  lang = 'en',
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const images = image ? [{ url: absoluteUrl(image), width: 1200, height: 630, alt: title }] : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(languages && {
        languages: {
          ...Object.fromEntries(Object.entries(languages).map(([k, v]) => [k === 'en' ? 'en-IN' : k === 'hi' ? 'hi-IN' : k, absoluteUrl(v)])),
          'x-default': absoluteUrl(languages.en ?? path),
        },
      }),
    },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } }
      : { index: false, follow: true },
    openGraph: {
      type,
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: lang === 'hi' ? 'hi_IN' : site.locale,
      ...(images && { images }),
      ...(type === 'article' && { publishedTime, modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      ...(site.twitterHandle && { site: site.twitterHandle }),
      ...(images && { images: images.map((i) => i.url) }),
    },
  };
}
