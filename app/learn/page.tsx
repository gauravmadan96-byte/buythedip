import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { TopicArt } from '@/components/TopicArt';
import { learnTopics } from '@/lib/content/learn';
import { staticPages } from '@/lib/content/pages';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.learn;

export const metadata = buildMetadata({ ...page, index: page.indexable });

export default function LearnHubPage() {
  return (
    <PageShell
      title="Learn the Stock Market"
      description={page.description}
      path={page.path}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Learn', path: page.path },
      ]}
      intro="Free, beginner-friendly guides, from what a share is to reading charts and managing risk."
    >
      <section className="container py-12" aria-labelledby="guides-heading">
        <h2 id="guides-heading" className="section-title">
          All guides
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {learnTopics.map((t) => (
            <article key={t.slug} className="card-link relative p-4">
              <TopicArt slug={t.slug} className="aspect-[24/17]" />
              <h3 className="mt-4 px-1 text-lg font-semibold text-white">
                <Link href={`/learn/${t.slug}`} className="after:absolute after:inset-0">
                  {t.title}
                </Link>
              </h3>
              <p className="mt-2 px-1 text-sm leading-relaxed text-ink-muted">{t.description}</p>
              <p className="mt-4 px-1 text-sm font-semibold text-sea-light">Read guide →</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
