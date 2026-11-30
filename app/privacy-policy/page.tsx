import { LegalPage } from '@/components/LegalPage';
import { privacyPolicy } from '@/lib/content/legal';
import { staticPages } from '@/lib/content/pages';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.privacy;
export const metadata = buildMetadata({ ...page, index: page.indexable });

export default function Page() {
  return <LegalPage title={page.title} description={page.description} path={page.path} updated={page.lastModified} sections={privacyPolicy} />;
}
