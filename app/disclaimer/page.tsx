import { LegalPage } from '@/components/LegalPage';
import { disclaimer } from '@/lib/content/legal';
import { staticPages } from '@/lib/content/pages';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.disclaimer;
export const metadata = buildMetadata({ ...page, index: page.indexable });

export default function Page() {
  return <LegalPage title={page.title} description={page.description} path={page.path} updated={page.lastModified} sections={disclaimer} />;
}
