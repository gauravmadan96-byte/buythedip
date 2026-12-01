import Image from 'next/image';
import Link from 'next/link';
import {
  academyFaqs,
  admissionSteps,
  centre,
  comparison,
  highlights,
  personas,
  mentor,
  modules,
  philosophy,
  programs,
  testimonials,
  videos,
  whyUs,
  type Program,
} from '@/lib/content/academy';
import { cn } from '@/lib/utils';
import { CheckIcon } from '../Icons';
import { LeadForm } from '../leads/LeadForm';
import { WhatsAppButton, WhatsAppLink } from '../WhatsAppWidget';
import { BrochureDownload } from './BrochureDownload';

const WA_ENQUIRY = 'Hi, I want to know about the Trading & Investing Mentorship Program and the next batch.';

/* ───────── Shared bits ───────── */

/** Section heading. `tone` matches the section background. */
export function SectionHead({ title, lead, tone = 'dark', id, className }: { title: string; lead?: string; tone?: 'dark' | 'light'; id?: string; className?: string }) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <h2 id={id} className={cn('font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-[2.6rem]', tone === 'dark' ? 'text-white' : 'text-navy')}>
        {title}
      </h2>
      {lead && <p className={cn('mt-4 text-lg leading-relaxed', tone === 'dark' ? 'text-ink-muted' : 'text-navy/70')}>{lead}</p>}
    </div>
  );
}

/** The brand's dip-and-recover line: red dip, gold buy point, green recovery. */
export function DipLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 260" className={className} fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path d="M0 120 L90 90 L150 130" stroke="#64748B" strokeOpacity=".5" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <path className="dip-draw" d="M150 130 L215 205" stroke="#FF0307" strokeWidth="4" strokeLinecap="round" />
      <path className="dip-draw dip-draw-2" d="M215 205 L285 160 L330 185 L420 95 L500 70 L600 20" stroke="#03CE60" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <circle className="dip-dot" cx="215" cy="205" r="9" fill="#D6A84F" />
      <circle className="dip-dot" cx="215" cy="205" r="18" stroke="#D6A84F" strokeOpacity=".45" strokeWidth="2" />
    </svg>
  );
}

/** Mentor photo, or a branded monogram frame until the real photo is added. */
export function MentorPortrait({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn('relative overflow-hidden rounded-[2rem] border border-gold/30 bg-navy', className)}>
      {mentor.photo ? (
        <Image src={mentor.photo} alt={`${mentor.name}, ${mentor.role} at Buy The Dip`} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover object-top" priority={priority} />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(120%_80%_at_50%_10%,#25374E,#101C2C_60%)]">
          <svg viewBox="0 0 200 220" className="h-3/5 w-auto text-navy-700" aria-hidden="true">
            <circle cx="100" cy="72" r="44" fill="currentColor" />
            <path d="M18 220c4-52 40-86 82-86s78 34 82 86" fill="currentColor" />
          </svg>
          <span className="mt-2 rounded-full border border-gold/40 px-3 py-1 text-xs text-gold-light">Ritesh sir’s photo goes here</span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent p-6 pt-20">
        <p className="font-display text-2xl font-bold text-white">{mentor.name}</p>
        <p className="text-sm text-gold-light">NISM-certified mentor · {mentor.role}</p>
      </div>
    </div>
  );
}

/* ───────── Credentials strip ───────── */

export function Credentials({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <dl className={cn('grid grid-cols-3 divide-x', tone === 'dark' ? 'divide-navy-700' : 'divide-navy/10')}>
      {mentor.credentials.map((c) => (
        <div key={c.label} className="flex flex-col px-3 first:pl-0 sm:px-6">
          <dt className={cn('order-2 mt-1 text-xs leading-snug sm:text-sm', tone === 'dark' ? 'text-ink-muted' : 'text-navy/65')}>{c.label}</dt>
          <dd className="order-1 font-display text-2xl font-bold text-gold sm:text-3xl">{c.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ───────── Program ───────── */

export function ProgramFacts({ program, tone = 'light' }: { program: Program; tone?: 'dark' | 'light' }) {
  const rows: [string, string | null][] = [
    ['Duration', program.duration],
    ['Format', program.mode],
    ['Batch timings', program.batchTimings],
    ['Language', program.language],
    ['Fee', program.fee],
    ['Next batch', program.nextBatch],
  ];
  return (
    <dl className={cn('divide-y text-sm', tone === 'light' ? 'divide-navy/10' : 'divide-navy-700')}>
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 py-3">
          <dt className={tone === 'light' ? 'text-navy/60' : 'text-ink-muted'}>{k}</dt>
          <dd className={cn('text-right font-semibold', v ? (tone === 'light' ? 'text-navy' : 'text-white') : tone === 'light' ? 'text-sea-deep' : 'text-sea-light')}>{v ?? 'Ask us'}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProgramSection({ showLink = true }: { showLink?: boolean }) {
  const program = programs.find((p) => p.flagship) ?? programs[0];
  return (
    <section id="program" className="bg-soft text-navy" aria-labelledby="program-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead
          id="program-heading"
          tone="light"
          title="One program. A clear path from beginner to independent trader."
          lead="A structured, practical mentorship that teaches you to analyse, plan and manage risk on your own, with Ritesh sir checking your work along the way."
        />

        <div className="mt-12 grid overflow-hidden rounded-[2rem] bg-white shadow-[0_1px_0_rgba(16,28,44,.06),0_24px_60px_-30px_rgba(16,28,44,.35)] lg:grid-cols-[1.35fr_1fr]">
          <div className="p-7 sm:p-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-deep">Flagship program</p>
            <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em]">{program.name}</h3>
            <p className="mt-3 text-navy/70">{program.forWho}</p>
            <p className="mt-8 font-semibold">By the end, you will be able to:</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {program.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[15px] leading-snug text-navy/80">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sea-deep" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col bg-navy p-7 text-white sm:p-10">
            <p className="font-semibold">Program details</p>
            <div className="mt-2">
              <ProgramFacts program={program} tone="dark" />
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <a href="#enrol" className="inline-flex h-12 items-center justify-center rounded-full bg-sea px-6 font-semibold text-navy-950 transition-colors hover:bg-sea-dark">
                Book a free demo class
              </a>
              <BrochureDownload variant="outline" />
              {showLink && (
                <Link href="/courses" className="mt-1 text-center text-sm text-ink-muted underline-offset-4 hover:text-white hover:underline">
                  See the full curriculum
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Learning journey / curriculum ───────── */

export function Journey({ tone = 'dark', title = 'Six modules, in the order that works' }: { tone?: 'dark' | 'light'; title?: string }) {
  const dark = tone === 'dark';
  return (
    <section id="curriculum" className={cn('scroll-mt-20', dark ? 'bg-navy-950' : 'bg-soft text-navy')} aria-labelledby="journey-heading">
      <div className="container py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="journey-heading" tone={tone} title={title} lead="Each module builds on the last. Open a module to see what it covers." />
          <BrochureDownload variant={dark ? 'outline' : 'light'} label="Download full syllabus" />
        </div>
        <ol className={cn('mt-12 divide-y border-y', dark ? 'divide-navy-700 border-navy-700' : 'divide-navy/10 border-navy/10')}>
          {modules.map((m, i) => (
            <li key={m.title}>
              <details className="faq group" open={i === 0}>
                <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-start gap-5 py-6 marker:hidden sm:gap-8">
                  <span className={cn('flex h-11 w-11 items-center justify-center rounded-full border font-display text-lg font-bold', dark ? 'border-gold/50 text-gold' : 'border-gold-deep/40 text-gold-deep')}>{i + 1}</span>
                  <span>
                    <span className={cn('block font-display text-xl font-semibold', dark ? 'text-white' : 'text-navy')}>{m.title}</span>
                    <span className={cn('mt-1 block max-w-2xl leading-relaxed', dark ? 'text-ink-muted' : 'text-navy/70')}>{m.desc}</span>
                  </span>
                  <span className="relative mt-3 h-4 w-4 shrink-0" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-gold" />
                    <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-gold transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>
                <ul className="grid gap-x-8 gap-y-2.5 pb-7 pl-16 sm:grid-cols-2 sm:pl-[4.75rem]">
                  {m.topics.map((t) => (
                    <li key={t} className={cn('flex gap-2.5 text-[15px]', dark ? 'text-ink-muted' : 'text-navy/75')}>
                      <CheckIcon className={cn('mt-0.5 h-4 w-4 shrink-0', dark ? 'text-sea-light' : 'text-sea-deep')} />
                      {t}
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Program highlights strip ───────── */

export function Highlights() {
  return (
    <section className="border-y border-navy-700/60 bg-navy" aria-label="Program highlights">
      <ul className="container grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4">
        {highlights.map((h) => (
          <li key={h.title} className="flex items-start gap-3 pr-4">
            <span className="mt-1 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
            <span>
              <span className="block font-semibold text-white">{h.title}</span>
              <span className="block text-sm text-ink-muted">{h.desc}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── Who is this for ───────── */

export function Personas() {
  return (
    <section className="bg-soft text-navy" aria-labelledby="personas-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="personas-heading" tone="light" title="Where are you starting from?" lead="Pick the one that sounds like you and talk to us about the right batch." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((p, i) => (
            <div key={p.title} className="relative flex flex-col overflow-hidden rounded-3xl bg-white p-7">
              <span className={cn('absolute inset-x-0 top-0 h-1', i % 2 ? 'bg-sea' : 'bg-gold')} aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-navy/70">{p.desc}</p>
              <WhatsAppLink message={p.message} className="mt-6 inline-flex items-center gap-1.5 self-start font-semibold text-sea-deep hover:underline">
                That’s me: talk to us
              </WhatsAppLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Comparison ───────── */

function Cell({ v, highlight }: { v: boolean | string; highlight?: boolean }) {
  if (v === true)
    return (
      <span className={cn('inline-flex h-7 w-7 items-center justify-center rounded-full', highlight ? 'bg-sea text-navy-950' : 'bg-sea/15 text-sea-light')}>
        <CheckIcon className="h-4 w-4" />
        <span className="sr-only">Yes</span>
      </span>
    );
  if (v === false)
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-down/15 text-[#ff5a5d]" aria-label="No">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </span>
    );
  return <span className="text-sm text-ink-muted">{v}</span>;
}

export function Comparison() {
  return (
    <section className="bg-navy" aria-labelledby="compare-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="compare-heading" title="Why not just follow tips or watch videos?" lead="Both are cheaper today and expensive later. Here’s the difference." />
        <div className="mt-12 overflow-x-auto rounded-3xl border border-navy-700">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Comparison of Buy The Dip mentorship with tip groups and self-learning</caption>
            <thead>
              <tr className="border-b border-navy-700">
                <th scope="col" className="p-5 text-sm font-medium text-ink-subtle">
                  <span className="sr-only">Feature</span>
                </th>
                {comparison.columns.map((c, i) => (
                  <th key={c} scope="col" className={cn('p-5 text-center font-display text-base font-semibold', i === 0 ? 'bg-sea/10 text-sea-light' : 'text-ink-muted')}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-700/70">
              {comparison.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="p-5 font-medium text-white">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={cn('p-5 text-center', i === 0 && 'bg-sea/10')}>
                      <Cell v={v} highlight={i === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ───────── Admission process ───────── */

export function Admission() {
  return (
    <section className="bg-soft text-navy" aria-labelledby="admission-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="admission-heading" tone="light" title="How to join" lead="Four steps, starting with a free demo. No payment until you’ve seen a class." />
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {admissionSteps.map((st, i) => (
            <li key={st.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-display font-bold text-gold">{i + 1}</span>
                {i < admissionSteps.length - 1 && <span className="hidden h-px flex-1 bg-navy/15 md:block" aria-hidden="true" />}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{st.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-navy/70">{st.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <a href="#enrol" className="inline-flex h-12 items-center rounded-full bg-sea px-7 font-semibold text-navy-950 hover:bg-sea-dark">
            Start with a free demo
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── Mentor ───────── */

export function MentorSection() {
  return (
    <section className="relative overflow-hidden bg-navy" aria-labelledby="mentor-heading">
      <div className="container grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[440px_1fr]">
        <MentorPortrait className="aspect-[4/5] w-full max-w-md" />
        <div>
          <SectionHead id="mentor-heading" title="Learn from someone who trades, not just teaches" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-muted">
            {mentor.bio.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div className="mt-10 max-w-lg">
            <Credentials />
          </div>
          {mentor.certificates.length > 0 && <p className="mt-6 text-sm text-ink-subtle">Certifications: {mentor.certificates.join(', ')}</p>}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/about" className="inline-flex h-12 items-center rounded-full border border-navy-700 px-6 text-sm font-semibold text-white transition-colors hover:border-gold/60">
              More about Ritesh sir
            </Link>
            <WhatsAppButton message="Hi, I would like to learn trading with Ritesh sir." label="Talk to us on WhatsApp" className="h-12 rounded-full px-6" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Philosophy ───────── */

export function Philosophy() {
  return (
    <section className="bg-navy-950" aria-labelledby="philosophy-heading">
      <div className="container py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead id="philosophy-heading" title="Our philosophy" lead="Why we teach the way we do, and why we will never sell you tips." />
            <DipLine className="mt-10 hidden h-40 w-full lg:block" />
          </div>
          <div className="divide-y divide-navy-700 border-y border-navy-700">
            {philosophy.map((p) => (
              <div key={p.title} className="grid gap-2 py-7 sm:grid-cols-[220px_1fr] sm:gap-8">
                <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="leading-relaxed text-ink-muted">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Why us ───────── */

export function WhyUs() {
  return (
    <section className="bg-soft text-navy" aria-labelledby="why-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="why-heading" tone="light" title="What you get that a YouTube playlist can’t give you" />
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <div key={w.title} className="bg-white p-7">
              <h3 className="font-display text-lg font-semibold">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy/70">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Centre gallery ───────── */

export function CentreGallery() {
  return (
    <section className="bg-soft text-navy" aria-labelledby="centre-heading">
      <div className="container py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="centre-heading" tone="light" title="Inside our centre" lead="Classroom sessions, live-market practice and batch reviews, all in one place." />
          {centre.address && (
            <p className="max-w-xs text-sm text-navy/70">
              {centre.address}
              {centre.mapUrl && (
                <>
                  {' '}
                  <a href={centre.mapUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-sea-deep underline-offset-4 hover:underline">
                    Get directions
                  </a>
                </>
              )}
            </p>
          )}
        </div>
        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
          {centre.photos.map((p, i) => (
            <figure key={i} className={cn('relative overflow-hidden rounded-2xl bg-navy/[0.06]', i === 0 && 'col-span-2 row-span-2')}>
              {p.src ? (
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 border-2 border-dashed border-navy/15 p-4 text-center">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 text-navy/30" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="9" cy="11" r="2" />
                    <path d="M21 17l-5-5-9 7" />
                  </svg>
                  <figcaption className="text-xs text-navy/50">{p.alt}</figcaption>
                </div>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Videos ───────── */

export function Videos() {
  return (
    <section className="bg-navy" aria-labelledby="videos-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="videos-heading" title="See how we teach" lead="Short videos from our classes and from students who have been through the program." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {videos.map((v) => (
            <figure key={v.title}>
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-navy-700 bg-navy-950">
                {v.youtubeId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-down/90 text-white">
                      <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span className="text-xs text-ink-subtle">YouTube video goes here</span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 font-semibold text-white">{v.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Testimonials ───────── */

export function Testimonials() {
  return (
    <section className="bg-soft text-navy" aria-labelledby="testimonials-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="testimonials-heading" tone="light" title="What our students say" lead="In their own words: what they learned and how their approach to the market changed." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className={cn('flex flex-col rounded-3xl bg-white p-7', t.placeholder && 'border-2 border-dashed border-navy/15 bg-white/60')}>
              {t.placeholder && <span className="mb-4 self-start rounded-full bg-navy/[0.06] px-2.5 py-1 text-[11px] font-semibold text-navy/60">Sample slot: add a real review</span>}
              <svg viewBox="0 0 32 24" className="h-6 w-8 text-gold" fill="currentColor" aria-hidden="true">
                <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19z" />
              </svg>
              <blockquote className={cn('mt-4 flex-1 text-[17px] leading-relaxed', t.placeholder ? 'text-navy/45' : 'text-navy/85')}>{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.photo ? (
                  <Image src={t.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                ) : (
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy font-semibold text-gold">{t.name.charAt(0)}</span>
                )}
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-navy/60">{[t.role, t.city].filter(Boolean).join(', ')}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */

export function AcademyFaq() {
  return (
    <section className="bg-navy-950" aria-labelledby="faq-heading">
      <div className="container grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead id="faq-heading" title="Questions before you join" />
        <div className="divide-y divide-navy-700/60 border-y border-navy-700/60">
          {academyFaqs.map((f) => (
            <details key={f.q} className="faq group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold text-white marker:hidden">
                {f.q}
                <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-gold" />
                  <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-gold transition-transform duration-300 group-open:rotate-90" />
                </span>
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Enrol (lead form) ───────── */

export function EnrolSection() {
  return (
    <section id="enrol" className="relative scroll-mt-20 overflow-hidden bg-navy" aria-labelledby="enrol-heading">
      <DipLine className="pointer-events-none absolute -right-20 bottom-0 h-64 w-[720px] opacity-30" />
      <div className="container relative grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead
            id="enrol-heading"
            title="Book a free demo class"
            lead="Sit in on a session, meet Ritesh sir and see how the program works before you decide. Our team will call or WhatsApp you with the next slot."
          />
          <ul className="mt-8 space-y-3 text-ink-muted">
            {['No obligation to enrol', 'Ask about fees, batches and timings', 'Get the full brochure'].map((b) => (
              <li key={b} className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sea-light" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <WhatsAppButton message={WA_ENQUIRY} label="Ask on WhatsApp" className="h-12 rounded-full px-6" />
            <BrochureDownload variant="outline" />
          </div>
        </div>
        <div className="rounded-3xl border border-navy-700 bg-navy-950/70 p-6 backdrop-blur sm:p-8">
          <LeadForm form="enquiry" defaultInterest="Free Demo Class" submitLabel="Book my free demo" />
        </div>
      </div>
    </section>
  );
}

/* ───────── Quick callback (course advisor) ───────── */

export function QuickCallback() {
  return (
    <section className="bg-soft text-navy" aria-labelledby="callback-heading">
      <div className="container pt-16 sm:pt-20">
        <div className="grid items-center gap-8 rounded-[2rem] bg-white p-7 shadow-[0_24px_60px_-34px_rgba(16,28,44,.4)] sm:p-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="callback-heading" className="font-display text-3xl font-bold leading-tight tracking-[-0.02em]">
              Not sure where to start? Talk to a course advisor.
            </h2>
            <p className="mt-3 text-navy/70">Leave your name and number. We’ll call you back to explain the program, fees and batch timings. No pressure to join.</p>
          </div>
          <div className="rounded-2xl bg-navy p-5 sm:p-6">
            <LeadForm form="enquiry" compact defaultInterest="Mentorship Program" submitLabel="Request a callback" />
          </div>
        </div>
      </div>
    </section>
  );
}
