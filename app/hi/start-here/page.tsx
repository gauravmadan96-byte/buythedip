import { StartHere } from '@/components/start/StartHere';
import { staticPages } from '@/lib/content/pages';
import { startHi } from '@/lib/content/start';
import { buildMetadata } from '@/lib/seo';

const path = '/hi/start-here';
const description =
  'डीमैट खाता खोला लेकिन कभी निवेश नहीं किया? पहले निवेश तक का आसान रोडमैप: क्या सीखें, कंपनी को कैसे परखें और किन गलतियों से बचें।';

export const metadata = buildMetadata({
  title: 'सुरक्षित निवेश की शुरुआत: नए निवेशकों के लिए रोडमैप',
  description,
  path,
  index: staticPages.start.indexable,
  lang: 'hi',
  languages: { en: '/start-here', hi: path },
});

export default function HindiStartHerePage() {
  return <StartHere c={startHi} path={path} description={description} />;
}
