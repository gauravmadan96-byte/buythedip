import { StartHere } from '@/components/start/StartHere';
import { staticPages } from '@/lib/content/pages';
import { startEn } from '@/lib/content/start';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.start;

export const metadata = buildMetadata({ ...page, index: page.indexable });

export default function StartHerePage() {
  return <StartHere c={startEn} path={page.path} description={page.description} />;
}
