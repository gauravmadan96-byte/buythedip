import Image from 'next/image';
import Link from 'next/link';
import {
  academyFaqs,
  admissions,
  admissionSteps,
  centre,
  comparison,
  edge,
  overview,
  highlights,
  mentor,
  personas,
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
import { CurriculumTabs } from './CurriculumTabs';
import { AwardIcon, CalendarIcon, ChatBubbleIcon, ClassroomIcon, ClockIcon, JournalIcon, MapPinIcon, PulseIcon, ShieldIcon, UserIcon } from './icons';

const ICONS = { classroom: ClassroomIcon, pulse: PulseIcon, chat: ChatBubbleIcon, journal: JournalIcon } as const;

/*
 * Brand system (from the brand template):
 *   Deep Navy #101C2C  trust bands          Soft White #F4F6F5  default light sections
 *   Brand Green #03CE60 primary actions     Brand Red #FF0307   the "dip", market movement
 *   Muted Gold #D6A84F premium highlights   Slate Grey #64748B  secondary information
 * Flat colour blocks, 24px radius ("rounded-block"), hairline borders, no glows or gradients.
 */

const WA_ENQUIRY = 'Hi, I want to know about the Trading & Investing Mentorship Program and the next batch.';

export const btn = {
  primary: 'btn-gradient inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-sea px-6 font-semibold text-navy',
  ghostDark: 'inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-navy-700 px-6 font-semibold text-white transition-colors hover:border-white/40',
  ghostLight: 'inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-navy/15 px-6 font-semibold text-navy transition-colors hover:border-navy/40',
};

type Tone = 'dark' | 'light';

/* ───────── Shared bits ───────── */

export function SectionHead({ title, lead, tone = 'light', id, className }: { title: string; lead?: string; tone?: Tone; id?: string; className?: string }) {
  return (
    <div data-reveal className={cn('max-w-2xl', className)}>
      <h2 id={id} className={cn('text-3xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-[2.75rem]', tone === 'dark' ? 'text-gradient-light' : 'text-navy')}>
        {title}
      </h2>
      {lead && <p className={cn('mt-4 text-lg leading-relaxed', tone === 'dark' ? 'text-ink-muted' : 'text-navy/65')}>{lead}</p>}
    </div>
  );
}

/** The brand's dip-and-recover line: red dip, gold buy point, green recovery. */
export function DipLine({ className, muted = '#64748B' }: { className?: string; muted?: string }) {
  return (
    <svg viewBox="0 0 600 260" className={className} fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path d="M0 120 L90 90 L150 130" stroke={muted} strokeOpacity=".6" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <path className="dip-draw" d="M150 130 L215 205" stroke="#FF0307" strokeWidth="5" strokeLinecap="round" />
      <path className="dip-draw dip-draw-2" d="M215 205 L285 160 L330 185 L420 95 L500 70 L600 20" stroke="#03CE60" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <circle className="dip-dot" cx="215" cy="205" r="10" fill="#D6A84F" />
    </svg>
  );
}

/** Mentor photo tile with name caption. */
export function MentorPortrait({ className, priority, caption = true }: { className?: string; priority?: boolean; caption?: boolean }) {
  return (
    <div className={cn('relative overflow-hidden rounded-block bg-navy-850', className)}>
      {mentor.photo ? (
        <Image src={mentor.photo} alt={`${mentor.name}, ${mentor.role} at Buy The Dip`} fill sizes="(min-width: 1024px) 480px, 90vw" className="object-cover object-top" priority={priority} />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 200 220" className="h-3/5 w-auto text-navy-700" aria-hidden="true">
            <circle cx="100" cy="72" r="44" fill="currentColor" />
            <path d="M18 220c4-52 40-86 82-86s78 34 82 86" fill="currentColor" />
          </svg>
        </div>
      )}
      {caption && (
        <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-navy/90 px-4 py-3 backdrop-blur-sm">
          <p className="font-bold text-white">{mentor.name}</p>
          <p className="text-sm text-gold">NISM-certified mentor · {mentor.role}</p>
        </div>
      )}
    </div>
  );
}

/** Credentials as brand swatch tiles: green, gold, white. */
export function Credentials({ tone = 'dark', className }: { tone?: Tone; className?: string }) {
  const tiles = ['bg-sea text-navy', 'bg-gold text-navy', tone === 'dark' ? 'bg-white text-navy' : 'bg-navy text-white'];
  return (
    <dl className={cn('grid grid-cols-3 gap-2 sm:gap-3', className)}>
      {mentor.credentials.map((c, i) => (
        <div key={c.label} className={cn('flex flex-col rounded-2xl p-3.5 sm:p-5', tiles[i % 3])}>
          <dt className="order-2 mt-1 text-xs font-medium leading-snug opacity-80 sm:text-sm">{c.label}</dt>
          <dd className="order-1 text-xl font-bold tracking-tight sm:text-3xl">{c.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ───────── Key facts bar (under the hero) ───────── */

export function KeyFacts() {
  const program = programs.find((p) => p.flagship) ?? programs[0];
  const facts = [
    { icon: ClassroomIcon, label: 'Format', value: program.mode ?? 'Classroom + live market' },
    { icon: UserIcon, label: 'Designed for', value: 'Beginners & part-time traders' },
    { icon: CalendarIcon, label: 'Next batch', value: program.nextBatch ?? 'Enrolling now' },
    { icon: AwardIcon, label: 'Mentor', value: 'Ritesh Agarwal, NISM-certified' },
  ];
  return (
    <section className="relative border-b border-line bg-white" aria-label="Program key facts">
      <dl className="container grid grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div key={f.label} className={cn('flex items-center gap-4 py-6 sm:py-7', i % 2 === 1 && 'pl-4 sm:pl-6', i > 0 && 'lg:border-l lg:border-line lg:pl-8', i >= 2 && 'border-t border-line lg:border-t-0')}>
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft text-navy sm:flex">
              <f.icon className="h-5 w-5" />
            </span>
            <div className="flex flex-col">
              <dt className="order-1 text-xs font-medium text-slate sm:text-sm">{f.label}</dt>
              <dd className="order-2 mt-0.5 text-[15px] font-semibold leading-snug text-navy sm:text-base">{f.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ───────── What's included ───────── */

export function Highlights() {
  return (
    <section className="bg-soft" aria-labelledby="included-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="included-heading" title="What’s included" lead="Everything you need to go from learning concepts to applying them with discipline." />
        <ul data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => {
            const Icon = ICONS[h.icon];
            return (
              <li key={h.title} className="card-hover flex flex-col rounded-block border border-line bg-white p-6 hover:border-sea/40">
                <span className="icon-gradient flex h-12 w-12 items-center justify-center rounded-xl text-sea transition-colors duration-300">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-navy">{h.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy/65">{h.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {h.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm text-navy/75">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-deep" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Quick callback (course advisor) ───────── */

export function QuickCallback() {
  return (
    <section className="bg-soft" aria-labelledby="callback-heading">
      <div className="container pb-4">
        <div className="grid items-center gap-8 rounded-block border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <h2 id="callback-heading" className="text-3xl font-bold leading-tight tracking-[-0.03em] text-navy">
              Not sure where to start? Talk to a course advisor.
            </h2>
            <p className="mt-3 text-navy/65">Leave your name and number. We’ll call you back about the program, fees and batch timings. No pressure to join.</p>
          </div>
          <div className="bg-navy-glow rounded-block p-5 sm:p-6">
            <LeadForm form="enquiry" compact defaultInterest="Mentorship Program" submitLabel="Request a callback" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Program ───────── */

export function ProgramFacts({ program, tone = 'light' }: { program: Program; tone?: Tone }) {
  const rows: [string, string | null][] = [
    ['Duration', program.duration],
    ['Format', program.mode],
    ['Batch timings', program.batchTimings],
    ['Language', program.language],
    ['Fee', program.fee],
    ['Next batch', program.nextBatch],
  ];
  const filled = rows.filter(([, v]) => v);
  if (filled.length === 0)
    return (
      <div className={cn('rounded-2xl p-4 text-sm leading-relaxed', tone === 'light' ? 'bg-soft text-navy/70' : 'bg-navy-850 text-ink-muted')}>
        Fees, duration and batch timings are shared on your free demo call, so you get details for the batch that suits you.
      </div>
    );
  return (
    <dl className={cn('divide-y text-sm', tone === 'light' ? 'divide-line' : 'divide-navy-700')}>
      {filled.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 py-3">
          <dt className={tone === 'light' ? 'text-navy/60' : 'text-ink-muted'}>{k}</dt>
          <dd className={cn('text-right font-semibold', v ? (tone === 'light' ? 'text-navy' : 'text-white') : tone === 'light' ? 'text-sea-deep' : 'text-sea')}>{v ?? 'Ask us'}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProgramSection({ showLink = true }: { showLink?: boolean }) {
  const program = programs.find((p) => p.flagship) ?? programs[0];
  return (
    <section id="program" className="scroll-mt-20 bg-white" aria-labelledby="program-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead
          id="program-heading"
          title="One program. A clear path from beginner to independent trader."
          lead="A structured, practical mentorship that teaches you to analyse, plan and manage risk on your own, with Ritesh sir checking your work along the way."
        />
        <div className="mt-12 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
          <div data-reveal className="rounded-block bg-soft-fade border-gradient p-7 sm:p-10">
            <span className="inline-flex rounded-lg bg-[linear-gradient(135deg,#F0D08C,#D6A84F)] px-2.5 py-1 text-xs font-bold text-navy">Flagship program</span>
            <h3 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-navy">{program.name}</h3>
            <p className="mt-3 text-navy/65">{program.forWho}</p>
            <p className="mt-8 font-semibold text-navy">By the end, you will be able to:</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {program.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[15px] leading-snug text-navy/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sea">
                    <CheckIcon className="h-3.5 w-3.5 text-navy" />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ ['--reveal-delay' as string]: '120ms' }} className="bg-navy-glow flex flex-col rounded-block p-7 text-white sm:p-10">
            <p className="text-lg font-bold">Program details</p>
            <div className="mt-2">
              <ProgramFacts program={program} tone="dark" />
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <a href="#enrol" className={btn.primary}>
                Book a free demo class
              </a>
              <BrochureDownload variant="outline" className="rounded-xl" />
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

/* ───────── Where are you starting from ───────── */

export function Personas() {
  return (
    <section className="bg-white" aria-labelledby="personas-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="personas-heading" title="Where are you starting from?" lead="Pick the one that sounds like you and talk to us about the right batch." />
        <div data-reveal-stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((p) => (
            <div key={p.title} className="card-hover flex flex-col rounded-block bg-soft-fade border border-line p-6">
              <h3 className="text-xl font-bold tracking-tight text-navy">{p.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-navy/65">{p.desc}</p>
              <WhatsAppLink message={p.message} className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-800">
                That’s me: talk to us
              </WhatsAppLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Mentor ───────── */

export function MentorSection() {
  return (
    <section id="mentor" className="bg-navy-glow relative scroll-mt-20 overflow-hidden" aria-labelledby="mentor-heading">
      <div className="container grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[460px_1fr]">
        <div data-reveal className="relative">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[1.9rem] bg-[linear-gradient(135deg,rgba(214,168,79,.55),rgba(3,206,96,.45))] opacity-60 blur-xl" />
          <MentorPortrait className="relative aspect-[4/5] w-full max-w-md" />
        </div>
        <div>
          <SectionHead id="mentor-heading" tone="dark" title="Learn from someone who trades, not just teaches" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-muted">
            {mentor.bio.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <Credentials className="mt-10 max-w-xl" />
          {mentor.certificates.length > 0 && <p className="mt-6 text-sm text-ink-subtle">Certifications: {mentor.certificates.join(', ')}</p>}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/about" className={btn.ghostDark}>
              More about Ritesh sir
            </Link>
            <WhatsAppButton message="Hi, I would like to learn trading with Ritesh sir." label="Talk to us on WhatsApp" className="h-12 rounded-xl px-6" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Curriculum ───────── */

export function Journey({ title = 'Curriculum' }: { title?: string }) {
  return (
    <section id="curriculum" className="scroll-mt-20 bg-soft" aria-labelledby="journey-heading">
      <div className="container py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="journey-heading" title={title} lead="Six modules in four tracks. Each builds on the last, and every concept is practised on live charts." />
          <BrochureDownload variant="light" label="Download full syllabus" className="rounded-xl" />
        </div>
        <CurriculumTabs />
      </div>
    </section>
  );
}

/* ───────── Comparison ───────── */

function Cell({ v, highlight }: { v: boolean | string; highlight?: boolean }) {
  if (v === true)
    return (
      <span className={cn('inline-flex h-8 w-8 items-center justify-center rounded-lg', highlight ? 'bg-sea text-navy' : 'bg-sea/15 text-sea')}>
        <CheckIcon className="h-4 w-4" />
        <span className="sr-only">Yes</span>
      </span>
    );
  if (v === false)
    return (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-down/15 text-[#ff5a5d]">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
        <span className="sr-only">No</span>
      </span>
    );
  return <span className="text-sm text-ink-muted">{v}</span>;
}

export function Comparison() {
  return (
    <section className="bg-navy-glow" aria-labelledby="compare-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="compare-heading" tone="dark" title="Why not just follow tips or watch videos?" lead="Both are cheaper today and expensive later. Here’s the difference." />
        <div data-reveal className="border-gradient-dark relative mt-12 overflow-x-auto rounded-block">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Comparison of Buy The Dip mentorship with tip groups and self-learning</caption>
            <thead>
              <tr>
                <th scope="col" className="p-5">
                  <span className="sr-only">Feature</span>
                </th>
                {comparison.columns.map((c, i) => (
                  <th key={c} scope="col" className={cn('p-5 text-center text-base font-bold', i === 0 ? 'bg-[linear-gradient(135deg,#2EE07F,#02AE51)] text-navy' : 'text-ink-muted')}>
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
                    <td key={i} className={cn('p-5 text-center', i === 0 && 'bg-sea/[0.08]')}>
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

/* ───────── Why us ───────── */

export function WhyUs() {
  return (
    <section className="bg-white" aria-labelledby="why-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="why-heading" title="What you get that a YouTube playlist can’t give you" />
        <div data-reveal-stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <div key={w.title} className="card-hover rounded-block border border-line bg-soft-fade p-6">
              <span className="icon-gradient flex h-11 w-11 items-center justify-center rounded-xl text-sea transition-colors duration-300">
                {[<UserIcon key="u" className="h-5 w-5" />, <JournalIcon key="j" className="h-5 w-5" />, <PulseIcon key="p" className="h-5 w-5" />, <ShieldIcon key="s" className="h-5 w-5" />][i % 4]}
              </span>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-navy">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy/65">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Philosophy ───────── */

export function Philosophy() {
  return (
    <section className="bg-white" aria-labelledby="philosophy-heading">
      <div className="container py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead id="philosophy-heading" title="Our philosophy" lead="Why we teach the way we do, and why we will never sell you tips." />
            <div className="bg-navy-glow mt-10 hidden rounded-block p-6 lg:block">
              <DipLine className="h-40 w-full" muted="#AAB6C6" />
              <p className="mt-4 text-sm text-ink-muted">The dip is where most traders panic. A plan is what lets you act calmly.</p>
            </div>
          </div>
          <div data-reveal-stagger className="grid gap-3 sm:grid-cols-2">
            {philosophy.map((p, i) => (
              <div key={p.title} className={cn('rounded-block p-6 text-navy', i === 0 ? 'bg-[linear-gradient(135deg,#2EE07F,#03CE60_50%,#02AE51)] sm:col-span-2' : 'card-hover border border-line bg-soft-fade')}>
                <h3 className="text-xl font-bold tracking-tight">{p.title}</h3>
                <p className={cn('mt-2 leading-relaxed', i === 0 ? 'text-navy/80' : 'text-navy/65')}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Centre gallery ───────── */

export function CentreGallery() {
  if (centre.photos.every((p) => !p.src)) return null; // shown once real photos are added
  return (
    <section className="bg-soft" aria-labelledby="centre-heading">
      <div className="container py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="centre-heading" title="Inside our centre" lead="Classroom sessions, live-market practice and batch reviews, all in one place." />
          {centre.address && (
            <p className="max-w-xs text-sm text-navy/65">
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
        <div className="mt-12 grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
          {centre.photos.map((p, i) => (
            <figure key={i} className={cn('relative overflow-hidden rounded-block bg-white', i === 0 && 'col-span-2 row-span-2')}>
              {p.src ? (
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 rounded-block border-2 border-dashed border-line p-4 text-center">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 text-slate" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="9" cy="11" r="2" />
                    <path d="M21 17l-5-5-9 7" />
                  </svg>
                  <figcaption className="text-xs text-navy/55">{p.alt}</figcaption>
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
  if (videos.every((v) => !v.youtubeId)) return null; // shown once real videos are added
  return (
    <section className="bg-navy-glow" aria-labelledby="videos-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="videos-heading" tone="dark" title="See how we teach" lead="Short videos from our classes and from students who have been through the program." />
        <div data-reveal-stagger className="mt-12 grid gap-3 md:grid-cols-3">
          {videos.map((v) => (
            <figure key={v.title} className="rounded-block bg-navy-850 p-3">
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy">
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
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-down text-white">
                      <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span className="text-xs text-ink-subtle">YouTube video goes here</span>
                  </div>
                )}
              </div>
              <figcaption className="px-2 pb-2 pt-4 font-semibold text-white">{v.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Testimonials ───────── */

export function Testimonials() {
  if (testimonials.every((t) => t.placeholder)) return null; // shown once real reviews are added
  return (
    <section className="bg-white" aria-labelledby="testimonials-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="testimonials-heading" title="What our students say" lead="In their own words: what they learned and how their approach to the market changed." />
        <div data-reveal-stagger className="mt-12 grid gap-3 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className={cn('flex flex-col rounded-block bg-soft p-7', t.placeholder && 'border-2 border-dashed border-line')}>
              {t.placeholder && <span className="mb-4 self-start rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-navy/60">Sample slot: add a real review</span>}
              <svg viewBox="0 0 32 24" className="h-6 w-8 text-gold" fill="currentColor" aria-hidden="true">
                <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19z" />
              </svg>
              <blockquote className={cn('mt-4 flex-1 text-[17px] leading-relaxed', t.placeholder ? 'text-navy/45' : 'text-navy/85')}>{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {t.photo ? (
                  <Image src={t.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-xl object-cover" />
                ) : (
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy font-semibold text-gold">{t.name.charAt(0)}</span>
                )}
                <span>
                  <span className="block font-semibold text-navy">{t.name}</span>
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

/* ───────── Admission process ───────── */

export function Admission() {
  return (
    <section className="bg-soft" aria-labelledby="admission-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="admission-heading" title="How to join" lead="Four steps, starting with a free demo. No payment until you’ve seen a class." />
        <ol data-reveal-stagger className="mt-12 grid gap-3 md:grid-cols-4">
          {admissionSteps.map((st, i) => (
            <li key={st.title} className={cn('rounded-block p-6', i === 0 ? 'bg-navy-glow text-white' : 'card-hover border border-line bg-white text-navy')}>
              <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl font-bold', i === 0 ? 'bg-[linear-gradient(135deg,#2EE07F,#02AE51)] text-navy pulse-dot' : 'bg-soft text-navy')}>{i + 1}</span>
              <h3 className="mt-6 text-lg font-bold tracking-tight">{st.title}</h3>
              <p className={cn('mt-1.5 text-[15px] leading-relaxed', i === 0 ? 'text-ink-muted' : 'text-navy/65')}>{st.desc}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <a href="#enrol" className={btn.primary}>
            Start with a free demo
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */

export function AcademyFaq() {
  return (
    <section className="bg-white" aria-labelledby="faq-heading">
      <div className="container grid gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead id="faq-heading" title="Questions before you join" />
        <div data-reveal-stagger className="space-y-3">
          {academyFaqs.map((f) => (
            <details key={f.q} className="faq group rounded-block bg-soft px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-navy marker:hidden">
                {f.q}
                <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-navy" />
                  <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-navy transition-transform duration-300 group-open:rotate-90" />
                </span>
              </summary>
              <p className="max-w-prose pb-6 leading-relaxed text-navy/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Admissions (enrol form + contact) ───────── */

export function EnrolSection() {
  const contact = [
    admissions.hours && { icon: ClockIcon, label: 'Admissions desk', value: admissions.hours },
    centre.address && { icon: MapPinIcon, label: 'Centre', value: centre.address },
    admissions.phone && { icon: ChatBubbleIcon, label: 'Phone', value: admissions.phone },
  ].filter(Boolean) as { icon: typeof ClockIcon; label: string; value: string }[];
  return (
    <section id="enrol" className="scroll-mt-20 bg-soft" aria-labelledby="enrol-heading">
      <div className="container py-20 sm:py-24">
        <div data-reveal className="bg-navy-glow grid overflow-hidden rounded-block lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col p-7 sm:p-10 lg:p-12">
            <SectionHead
              id="enrol-heading"
              tone="dark"
              title="Apply for the next batch"
              lead="Start with a free demo class: sit in on a session, meet Ritesh sir and see how the program works before you decide. Our admissions team will call you with the next available slot."
            />
            <ul className="mt-8 space-y-3 text-ink-muted">
              {['No payment or obligation to enrol', 'Ask about fees, batches and timings', 'Get the full brochure on the call'].map((b) => (
                <li key={b} className="flex gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sea" />
                  {b}
                </li>
              ))}
            </ul>
            {contact.length > 0 && (
              <dl className="mt-8 space-y-4 border-t border-navy-700 pt-8">
                {contact.map((c) => (
                  <div key={c.label} className="flex gap-3">
                    <c.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <dt className="text-sm text-ink-subtle">{c.label}</dt>
                      <dd className="text-white">{c.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <WhatsAppButton message={WA_ENQUIRY} label="Ask on WhatsApp" className="h-12 rounded-xl px-6" />
              <BrochureDownload variant="outline" className="rounded-xl" />
            </div>
          </div>
          <div className="bg-navy-850/80 p-7 backdrop-blur sm:p-10 lg:p-12">
            <p className="text-lg font-bold text-white">Your details</p>
            <p className="mt-1 text-sm text-ink-muted">We usually call back within one working day.</p>
            <div className="mt-6">
              <LeadForm form="enquiry" defaultInterest="Free Demo Class" submitLabel="Book my free demo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Program overview (image cards) ───────── */

function OverviewArt({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`ov-bg-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16273D" />
          <stop offset="1" stopColor="#101C2C" />
        </linearGradient>
        <linearGradient id={`ov-g-${kind}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2EE07F" />
          <stop offset="1" stopColor="#02AE51" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#ov-bg-${kind})`} />
      <circle cx="270" cy="20" r="80" fill="#03CE60" opacity=".08" />
      <circle cx="30" cy="170" r="70" fill="#D6A84F" opacity=".08" />
      {kind === 'classroom' && (
        <g>
          <rect x="70" y="30" width="180" height="100" rx="10" fill="#1E3049" stroke="#2E425E" />
          <path d="M88 108 L120 84 L140 98 L170 66 L190 78 L232 48" fill="none" stroke={`url(#ov-g-${kind})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="140" cy="98" r="5" fill="#D6A84F" />
          <rect x="150" y="130" width="20" height="18" fill="#2E425E" />
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} cx={100 + k * 40} cy="162" r="9" fill="#2E425E" />
          ))}
        </g>
      )}
      {kind === 'review' && (
        <g>
          <rect x="90" y="24" width="140" height="134" rx="12" fill="#F4F6F5" />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <rect x="108" y={46 + k * 26} width="16" height="16" rx="4" fill={k < 3 ? '#03CE60' : '#E2E7EA'} />
              {k < 3 && <path d={`M111 ${54 + k * 26} l3 3 l6 -6`} stroke="#101C2C" strokeWidth="2" fill="none" strokeLinecap="round" />}
              <rect x="134" y={50 + k * 26} width={70 - k * 8} height="8" rx="4" fill="#C9D1DA" />
            </g>
          ))}
          <circle cx="232" cy="136" r="22" fill="#D6A84F" />
          <path d="M222 136 l7 7 l13 -14" stroke="#101C2C" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {kind === 'plan' && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
            const up = [1, 0, 1, 1, 0, 1, 1, 1][k];
            const h = [30, 22, 40, 34, 26, 46, 52, 60][k];
            const y = 140 - [20, 10, 30, 40, 34, 52, 64, 80][k];
            return (
              <g key={k}>
                <line x1={84 + k * 22} x2={84 + k * 22} y1={y - 10} y2={y + h + 8} stroke={up ? '#03CE60' : '#FF0307'} strokeOpacity=".7" />
                <rect x={78 + k * 22} y={y} width="12" height={h} rx="2" fill={up ? '#03CE60' : '#FF0307'} />
              </g>
            );
          })}
          <line x1="70" x2="260" y1="120" y2="120" stroke="#FF0307" strokeDasharray="4 4" strokeOpacity=".8" />
          <line x1="70" x2="260" y1="44" y2="44" stroke="#03CE60" strokeDasharray="4 4" strokeOpacity=".8" />
          <text x="262" y="124" fill="#FF6B6E" fontSize="10" fontFamily="sans-serif">SL</text>
          <text x="262" y="48" fill="#6BF0A6" fontSize="10" fontFamily="sans-serif">TGT</text>
        </g>
      )}
    </svg>
  );
}

export function ProgramOverview() {
  return (
    <section id="overview" className="scroll-mt-20 bg-white" aria-labelledby="overview-heading">
      <div className="container py-20 sm:py-24">
        <SectionHead id="overview-heading" title="Program overview" lead="Learn the concepts, practise them under a mentor’s eye, and leave with a plan that is yours." />
        <div data-reveal-stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {overview.map((o) => (
            <article key={o.title} className="card-hover group flex flex-col overflow-hidden rounded-block border border-line bg-white">
              <div className="aspect-[16/9] overflow-hidden">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <OverviewArt kind={o.art} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-gold-deep">{o.label}</p>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-navy">{o.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy/65">{o.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {o.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm text-navy/75">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-deep" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── The trader's edge ───────── */

export function TradersEdge() {
  return (
    <section className="bg-navy-glow relative overflow-hidden" aria-labelledby="edge-heading">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div className="container relative grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead id="edge-heading" tone="dark" title="The trader’s edge" lead="What changes after the program: not a secret indicator, but how you make decisions." />
          <div data-reveal className="mt-10 rounded-block border border-navy-700 bg-navy-850/70 p-6">
            <DipLine className="h-36 w-full" muted="#AAB6C6" />
            <p className="mt-3 text-sm text-ink-muted">Most traders panic in the dip. A trader with a plan already knows what to do.</p>
          </div>
        </div>
        <ul data-reveal-stagger className="space-y-3">
          {edge.map((e) => (
            <li key={e.title} className="flex gap-4 rounded-2xl border border-navy-700 bg-navy-850/60 p-5 transition-colors hover:border-sea/40">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#2EE07F,#02AE51)]">
                <CheckIcon className="h-4 w-4 text-navy" />
              </span>
              <span>
                <span className="block font-bold text-white">{e.title}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-ink-muted">{e.desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Disclaimer ───────── */

export function DisclaimerBlock() {
  return (
    <section className="bg-white" aria-labelledby="disclaimer-heading">
      <div className="container pb-20">
        <div className="rounded-block border border-line bg-soft p-6 sm:p-8">
          <h2 id="disclaimer-heading" className="flex items-center gap-2 font-bold text-navy">
            <ShieldIcon className="h-5 w-5 text-gold-deep" /> Important disclaimer
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-navy/65">
            Buy The Dip Academy provides trading and investing education only. We do not provide stock tips, buy or sell calls,
            portfolio management or investment advice, and we do not promise or guarantee any returns. Trading and investing in
            securities, especially derivatives, involves substantial risk of loss. Past performance and examples used in class are for
            learning only. Please make your own decisions and consult a SEBI-registered investment adviser where appropriate.
          </p>
        </div>
      </div>
    </section>
  );
}
