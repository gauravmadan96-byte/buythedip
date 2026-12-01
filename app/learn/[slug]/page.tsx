import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PageShell } from '@/components/PageShell';
import { ReadingProgress } from '@/components/ReadingProgress';
import { RichText } from '@/components/RichText';
import { TopicArt } from '@/components/TopicArt';
import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
import { guides } from '@/lib/content/guides';
import { guidesHi } from '@/lib/content/guides-hi';
import { getLearnTopic, learnTopics } from '@/lib/content/learn';
import { formatDate } from '@/lib/format';
import { articleSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

// Pre-render every guide as static HTML; unknown slugs → 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return learnTopics.map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const topic = getLearnTopic((await params).slug);
  if (!topic) return {};
  return buildMetadata({
    title: topic.title,
    description: topic.description,
    path: `/learn/${topic.slug}`,
    type: 'article',
    index: topic.published && !!guides[topic.slug],
    publishedTime: topic.datePublished,
    modifiedTime: topic.dateModified,
    ...(guidesHi[topic.slug] && { languages: { en: `/learn/${topic.slug}`, hi: `/hi/learn/${topic.slug}` } }),
  });
}

export default async function LearnTopicPage({ params }: Props) {
  const topic = getLearnTopic((await params).slug);
  const guide = topic && guides[topic.slug];
  if (!topic || !guide) notFound();
  const path = `/learn/${topic.slug}`;
  const idx = learnTopics.findIndex((t) => t.slug === topic.slug);
  const prev = learnTopics[idx - 1];
  const next = learnTopics[idx + 1];
  const words = [guide.intro, ...guide.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])])].join(' ').split(/\s+/).length;

  return (
    <PageShell
      title={topic.title}
      description={topic.description}
      path={path}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Learn', path: '/learn' },
        { name: topic.title, path },
      ]}
      intro={
        <>
          <span className="block">{guide.intro}</span>
          {guidesHi[topic.slug] && (
            <Link href={`/hi/learn/${topic.slug}`} hrefLang="hi" className="mt-5 inline-flex rounded-full border border-navy-700 px-4 py-1.5 text-sm text-white hover:border-sea/50">
              हिंदी में पढ़ें
            </Link>
          )}
        </>
      }
    >
      <ReadingProgress />
      {topic.datePublished && (
        <JsonLd
          data={articleSchema({
            headline: topic.title,
            description: topic.description,
            path,
            datePublished: topic.datePublished,
            dateModified: topic.dateModified,
          })}
        />
      )}

      <div className="container grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0">
          <p className="text-sm text-ink-subtle">
            {Math.max(2, Math.round(words / 200))} min read{topic.datePublished && ` · Updated ${formatDate(topic.dateModified ?? topic.datePublished)}`}
          </p>

          <div className="mt-8 space-y-10">
            {guide.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-2xl font-bold tracking-tight text-white">{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 max-w-prose text-[17px] leading-8 text-ink-muted">
                    <RichText text={p} />
                  </p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 max-w-prose space-y-3">
                    {s.bullets.map((b, i) => (
                      <li key={i} className="flex gap-3 text-[17px] leading-7 text-ink-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sea-light" aria-hidden="true" />
                        <span>
                          <RichText text={b} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="mt-12 rounded-2xl border border-sea/30 bg-sea/10 p-6" aria-labelledby="takeaways">
            <h2 id="takeaways" className="text-lg font-bold text-white">
              Key takeaways
            </h2>
            <ul className="mt-4 space-y-2">
              {guide.keyTakeaways.map((k) => (
                <li key={k} className="flex gap-2.5 text-ink-muted">
                  <span className="text-sea-light" aria-hidden="true">✓</span>
                  {k}
                </li>
              ))}
            </ul>
          </aside>

          <section className="mt-10 rounded-2xl border border-navy-700/70 bg-navy p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h2 className="text-lg font-bold text-white">Learn this in a classroom</h2>
              <p className="mt-1 text-sm text-ink-muted">Our offline stock market classes cover this topic with live chart practice and an instructor to answer your questions.</p>
            </div>
            <div className="mt-4 flex shrink-0 flex-wrap gap-3 sm:mt-0">
              <ButtonLink href="/offline-stock-market-classes">View classes</ButtonLink>
              <WhatsAppButton message="I am interested in your offline stock market classes." label="WhatsApp" />
            </div>
          </section>

          <p className="mt-10 text-xs leading-relaxed text-ink-subtle">
            This guide is for education only and is not investment advice. Examples are illustrative. Investing involves risk, including loss of capital.
          </p>

          <nav className="mt-10 grid gap-4 border-t border-navy-700/60 pt-8 sm:grid-cols-2" aria-label="More guides">
            {prev ? (
              <Link href={`/learn/${prev.slug}`} className="card-link p-5">
                <span className="text-xs text-ink-subtle">← Previous</span>
                <span className="mt-1 block font-semibold text-white">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/learn/${next.slug}`} className="card-link p-5 sm:text-right">
                <span className="text-xs text-ink-subtle">Next →</span>
                <span className="mt-1 block font-semibold text-white">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <TopicArt slug={topic.slug} className="aspect-[24/17]" />
          {topic.relatedTool && (
            <div className="card p-5">
              <p className="font-semibold text-white">Put it into practice</p>
              <p className="mt-1 text-sm text-ink-muted">
                {topic.relatedTool === '/fundamental-analysis' ? 'Analyse any stock’s fundamentals for free.' : 'Open a free interactive chart with every indicator.'}
              </p>
              <ButtonLink href={topic.relatedTool} size="sm" className="mt-4 w-full">
                {topic.relatedTool === '/fundamental-analysis' ? 'Fundamental analysis tool' : 'Technical analysis tool'}
              </ButtonLink>
            </div>
          )}
          <nav className="card p-5" aria-label="All guides">
            <p className="font-semibold text-white">All guides</p>
            <ul className="mt-3 space-y-2 text-sm">
              {learnTopics.map((t) => (
                <li key={t.slug}>
                  <Link href={`/learn/${t.slug}`} aria-current={t.slug === topic.slug ? 'page' : undefined} className={t.slug === topic.slug ? 'text-sea-light' : 'text-ink-muted hover:text-white'}>
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </PageShell>
  );
}
