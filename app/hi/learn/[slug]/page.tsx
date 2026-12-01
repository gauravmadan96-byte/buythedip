import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PageShell } from '@/components/PageShell';
import { ReadingProgress } from '@/components/ReadingProgress';
import { RichText } from '@/components/RichText';
import { ButtonLink } from '@/components/ui/Button';
import { guidesHi } from '@/lib/content/guides-hi';
import { getLearnTopic } from '@/lib/content/learn';
import { articleSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(guidesHi).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const g = guidesHi[slug];
  const topic = getLearnTopic(slug);
  if (!g || !topic) return {};
  return buildMetadata({
    title: g.title,
    description: g.description,
    path: `/hi/learn/${slug}`,
    type: 'article',
    lang: 'hi',
    index: topic.published,
    publishedTime: topic.datePublished,
    languages: { en: `/learn/${slug}`, hi: `/hi/learn/${slug}` },
  });
}

export default async function HindiGuidePage({ params }: Props) {
  const { slug } = await params;
  const g = guidesHi[slug];
  const topic = getLearnTopic(slug);
  if (!g || !topic) notFound();
  const path = `/hi/learn/${slug}`;
  const others = Object.entries(guidesHi).filter(([s]) => s !== slug);

  return (
    <PageShell
      title={g.title}
      description={g.description}
      path={path}
      crumbs={[
        { name: 'होम', path: '/' },
        { name: 'शुरुआत', path: '/hi/start-here' },
        { name: g.title, path },
      ]}
      intro={
        <>
          <span className="block">{g.intro}</span>
          <Link href={`/learn/${slug}`} hrefLang="en" className="mt-5 inline-flex rounded-full border border-navy-700 px-4 py-1.5 text-sm text-white hover:border-sea/50">
            Read in English
          </Link>
        </>
      }
    >
      <ReadingProgress />
      {topic.datePublished && <JsonLd data={{ ...articleSchema({ headline: g.title, description: g.description, path, datePublished: topic.datePublished, dateModified: topic.dateModified }), inLanguage: 'hi-IN' }} />}
      <div className="container py-12">
        <article className="max-w-prose space-y-10">
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-bold text-white">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-[17px] text-ink-muted">
                  <RichText text={p} />
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-4 space-y-3">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-[17px] text-ink-muted">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-sea-light" aria-hidden="true" />
                      <span>
                        <RichText text={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <aside className="rounded-2xl border border-sea/30 bg-sea/10 p-6">
            <h2 className="text-lg font-bold text-white">मुख्य बातें</h2>
            <ul className="mt-4 space-y-2">
              {g.keyTakeaways.map((k) => (
                <li key={k} className="flex gap-2.5 text-ink-muted">
                  <span className="text-sea-light" aria-hidden="true">✓</span>
                  {k}
                </li>
              ))}
            </ul>
          </aside>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/fundamental-analysis" className="rounded-full">
              किसी कंपनी का विश्लेषण करें
            </ButtonLink>
            <ButtonLink href="/offline-stock-market-classes" variant="secondary" className="rounded-full">
              क्लासरूम कोर्स देखें
            </ButtonLink>
          </div>

          {others.length > 0 && (
            <nav aria-label="और गाइड" className="border-t border-navy-700/60 pt-8">
              <p className="font-semibold text-white">और पढ़ें</p>
              <ul className="mt-3 space-y-2">
                {others.map(([s, o]) => (
                  <li key={s}>
                    <Link href={`/hi/learn/${s}`} className="text-sea-light hover:underline">
                      {o.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/hi/start-here" className="text-sea-light hover:underline">
                    नए निवेशकों के लिए रोडमैप
                  </Link>
                </li>
              </ul>
            </nav>
          )}

          <p className="text-xs text-ink-subtle">यह गाइड केवल शिक्षा के लिए है, निवेश सलाह नहीं। उदाहरण केवल समझाने के लिए हैं। निवेश में जोखिम होता है, जिसमें पूँजी का नुकसान भी शामिल है।</p>
        </article>
      </div>
    </PageShell>
  );
}
