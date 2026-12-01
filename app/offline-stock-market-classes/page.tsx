import Image from 'next/image';
import { CheckIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { LeadForm } from '@/components/leads/LeadForm';
import { PageShell } from '@/components/PageShell';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
import { classroomBenefits, curriculum, highlights, offlineCourse as c } from '@/lib/content/offline';
import { staticPages } from '@/lib/content/pages';
import { courseSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.offline;
export const metadata = buildMetadata({ ...page, index: page.indexable });

const WA_MESSAGE = 'I am interested in your offline stock market classes.';

export default function OfflineClassesPage() {
  const details: [string, string | null][] = [
    ['Location', c.location],
    ['Duration', c.duration],
    ['Batch timings', c.batchTimings],
    ['Language', c.language],
    ['Course fee', c.fee],
    ['Next batch', c.nextBatch],
  ];
  const courseReady = Boolean(c.name && c.duration && c.fee);

  return (
    <PageShell
      title="Offline Stock Market Classes"
      description={page.description}
      path={page.path}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Offline Classes', path: page.path },
      ]}
      intro="Classroom training for people who want to invest with confidence: understand how companies work, read their numbers, manage risk and avoid the mistakes that cost beginners money. No tips, no shortcuts."
    >
      {courseReady && <JsonLd data={courseSchema({ name: c.name, description: page.description, path: page.path })} />}

      {/* ── Intro + details ── */}
      <section className="container grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="section-title">Learn the stock market the practical way</h2>
          <p className="section-lead">
            Free tools and articles are a great start, but many people learn faster with structure and someone to ask. Our offline
            course turns the same analysis you see on this website into a skill you can apply yourself, so you invest in businesses you
            understand instead of following tips.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {details.map(([k, v]) => (
              <div key={k} className="rounded-lg border border-navy-700/70 bg-navy p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">{k}</dt>
                <dd className={v ? 'mt-1 font-semibold text-white' : 'mt-1 text-sm text-ink-muted'}>{v ?? 'Ask us for details'}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#enquire" className="inline-flex h-11 items-center rounded-lg bg-sea px-5 text-sm font-semibold text-white hover:bg-sea-dark">
              Send an enquiry
            </a>
            <WhatsAppButton message={WA_MESSAGE} label="Enquire on WhatsApp" />
          </div>
        </div>
        <Image
          src="/images/classroom.svg"
          alt="Illustration of an instructor explaining a stock chart to a classroom of students"
          width={600}
          height={420}
          className="h-auto w-full rounded-2xl border border-navy-700/70"
          priority
        />
      </section>

      {/* ── Curriculum ── */}
      <section className="border-y border-navy-700/60 bg-navy-900" aria-labelledby="learn-heading">
        <div className="container py-14">
          <h2 id="learn-heading" className="section-title">
            What you will learn
          </h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {curriculum.map((m, i) => (
              <li key={m.title} className="card flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sea/40 font-bold text-sea-light">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-white">{m.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{m.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Highlights + benefits ── */}
      <section className="container grid gap-12 py-14 lg:grid-cols-2">
        <div>
          <h2 className="section-title">Course highlights</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((h) => (
              <div key={h.title} className="card p-5">
                <h3 className="font-semibold text-white">{h.title}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="section-title">Why learn in a classroom?</h2>
          <ul className="mt-8 space-y-4">
            {classroomBenefits.map((b) => (
              <li key={b} className="flex gap-3 text-ink-muted">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sea-light" />
                {b}
              </li>
            ))}
          </ul>
          {c.instructors.length > 0 && (
            <div className="mt-10">
              <h2 className="text-xl font-bold text-white">Your instructors</h2>
              <ul className="mt-4 space-y-3">
                {c.instructors.map((p) => (
                  <li key={p.name} className="card p-4">
                    <p className="font-semibold text-white">{p.name}</p>
                    <p className="mt-1 text-sm text-ink-muted">{p.bio}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ── Enquiry ── */}
      <section id="enquire" className="scroll-mt-20 border-t border-navy-700/60 bg-navy-900" aria-labelledby="enquire-heading">
        <div className="container grid gap-10 py-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 id="enquire-heading" className="section-title">
              Enquire about the next batch
            </h2>
            <p className="section-lead">
              Share your details and we’ll contact you with the schedule, fees and location. Prefer to chat? Message us on WhatsApp.
            </p>
            <div className="mt-6">
              <WhatsAppButton message={WA_MESSAGE} label="Chat on WhatsApp" />
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <LeadForm form="enquiry" defaultInterest="Offline Classes" submitLabel="Send enquiry" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
