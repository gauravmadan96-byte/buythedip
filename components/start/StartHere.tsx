import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { ButtonLink } from '@/components/ui/Button';
import type { StartContent } from '@/lib/content/start';
import { Checklist } from './Checklist';

const SEBI_STUDY = 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233506209.pdf';

/** Beginner roadmap page, rendered in English or Hindi from the same content shape. */
export function StartHere({ c, path, description }: { c: StartContent; path: string; description: string }) {
  const home = c.lang === 'hi' ? 'होम' : 'Home';
  return (
    <PageShell
      title={c.title}
      description={description}
      path={path}
      crumbs={[
        { name: home, path: '/' },
        { name: c.lang === 'hi' ? 'शुरुआत' : 'Start here', path },
      ]}
      intro={
        <>
          <span className="block">{c.intro}</span>
          <Link href={c.switchHref} hrefLang={c.lang === 'hi' ? 'en' : 'hi'} className="mt-5 inline-flex rounded-full border border-navy-700 px-4 py-1.5 text-sm text-white hover:border-sea/50">
            {c.switchLabel}
          </Link>
        </>
      }
    >
      <div className="container grid gap-14 py-14 lg:grid-cols-[1.25fr_1fr]">
        {/* Roadmap: a real sequence, so numbered */}
        <section aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="section-title">
            {c.stepsTitle}
          </h2>
          <ol className="relative mt-10 space-y-10 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-sea/60 before:to-navy-700/40">
            {c.steps.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[2.5rem_1fr] gap-5">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-sea/50 bg-navy-950 font-display font-semibold text-sea-light">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 max-w-prose leading-relaxed text-ink-muted">{s.body}</p>
                  {s.link && (
                    <Link href={s.link.href} className="mt-3 inline-block font-medium text-sea-light underline-offset-4 hover:underline">
                      {s.link.label}
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Checklist */}
        <aside className="lg:sticky lg:top-28 lg:self-start" aria-labelledby="check-heading">
          <div className="rounded-3xl border border-navy-700/70 bg-navy p-6 sm:p-8">
            <h2 id="check-heading" className="text-2xl font-semibold text-white">
              {c.checklistTitle}
            </h2>
            <p className="mt-2 text-sm text-ink-muted">{c.checklistIntro}</p>
            <div className="mt-6">
              <Checklist
                items={c.checklist}
                storageKey={`btd_first_stock_${c.lang}`}
                doneText={c.checklistDone}
                progress={c.checklist.map((_, i) => c.checklistProgress(i, c.checklist.length)).concat(c.checklistProgress(c.checklist.length, c.checklist.length))}
                resetLabel={c.checklistReset}
              />
            </div>
          </div>
        </aside>
      </div>

      {/* Mistakes */}
      <section className="border-y border-navy-700/60 bg-navy-900/60" aria-labelledby="mistakes-heading">
        <div className="container py-16">
          <h2 id="mistakes-heading" className="section-title max-w-2xl">
            {c.mistakesTitle}
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.mistakes.map((m) => (
              <div key={m.title} className="border-t border-down/40 pt-4">
                <h3 className="text-lg font-semibold text-white">{m.title}</h3>
                <p className="mt-1.5 text-ink-muted">{m.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-ink-subtle">
            {c.statNote}{' '}
            <a href={SEBI_STUDY} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink-muted">
              SEBI, FY25–FY26
            </a>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-16">
        <div className="rounded-[2rem] border border-sea/30 bg-gradient-to-br from-sea/15 via-navy to-navy p-8 sm:p-12">
          <h2 className="section-title">{c.ctaTitle}</h2>
          <p className="section-lead">{c.ctaBody}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={c.ctaPrimary.href} size="lg" className="rounded-full">
              {c.ctaPrimary.label}
            </ButtonLink>
            <ButtonLink href={c.ctaSecondary.href} variant="secondary" size="lg" className="rounded-full">
              {c.ctaSecondary.label}
            </ButtonLink>
          </div>
        </div>
        <p className="mt-6 max-w-prose text-xs leading-relaxed text-ink-subtle">{c.disclaimer}</p>
      </section>
    </PageShell>
  );
}
