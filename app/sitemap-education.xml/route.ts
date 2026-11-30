import { sitemapSources, urlsetXml, xmlResponse } from '@/lib/sitemap';

export const revalidate = 3600;

export function GET() {
  return xmlResponse(urlsetXml(sitemapSources['sitemap-education.xml']()));
}
