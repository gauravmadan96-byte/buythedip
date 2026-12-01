import Image from 'next/image';
import Link from 'next/link';
import {
  academyFaqs,
  admissions,
  admissionSteps,
  centre,
  comparison,
  highlights,
  mentor,
  modules,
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
    <section className="bg-navy-glow relative overflow-hidden" aria-labelledby="mentor-heading">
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

export function Journey({ title = 'Six modules, in the order that works' }: { title?: string }) {
  return (
    <section id="curriculum" className="scroll-mt-20 bg-soft" aria-labelledby="journey-heading">
      <div className="container py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="journey-heading" title={title} lead="Each module builds on the last. Open a module to see what it covers." />
          <BrochureDownload variant="light" label="Download full syllabus" className="rounded-xl" />
        </div>
        <ol data-reveal-stagger className="mt-12 space-y-3">
          {modules.map((m, i) => (
            <li key={m.title}>
              <details className="faq group rounded-block border border-line bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_-28px_rgba(16,28,44,.45)] open:border-gold/50" open={i === 0}>
                <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-4 p-5 marker:hidden sm:gap-6 sm:p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-lg font-bold text-gold transition-colors group-open:bg-[linear-gradient(135deg,#F0D08C,#D6A84F)] group-open:text-navy">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="block text-lg font-bold tracking-tight text-navy sm:text-xl">{m.title}</span>
                    <span className="mt-1 hidden max-w-2xl text-[15px] leading-relaxed text-navy/60 sm:block">{m.desc}</span>
                  </span>
                  <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-navy" />
                    <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-navy transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>
                <div className="px-5 pb-6 sm:pl-[6.5rem] sm:pr-6">
                  <p className="mb-4 text-[15px] leading-relaxed text-navy/60 sm:hidden">{m.desc}</p>
                  <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {m.topics.map((t) => (
                      <li key={t} className="flex gap-2.5 text-[15px] text-navy/80">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-deep" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>
          ))}
        </ol>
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
              title="Book your free demo class"
              lead="Sit in on a session, meet Ritesh sir and see how the program works before you decide. Our admissions team will call you with the next available slot."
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
