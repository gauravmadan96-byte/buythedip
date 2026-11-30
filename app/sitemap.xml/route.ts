import { sitemapIndexXml, xmlResponse } from '@/lib/sitemap';

// Sitemap index: lists every non-empty child sitemap.
export const revalidate = 3600;

export function GET() {
  return xmlResponse(sitemapIndexXml());
}
