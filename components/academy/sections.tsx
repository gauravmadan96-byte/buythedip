import Image from 'next/image';
import Link from 'next/link';
import {
  academyFaqs,
  admissions,
  admissionSteps,
  centre,
  comparison,
  edge,
  heroVideo,
  highlights,
  mentor,
  overview,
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
import { InstagramReel } from './InstagramReel';
import { CountUp } from '../ux/CountUp';

/*
 * Premium dark luxury system on the brand palette:
 *   Deep Navy #101C2C base · Muted Gold #D6A84F premium accent & primary action
 *   Brand Green #03CE60 confirmations · Brand Red #FF0307 the dip · Slate Grey secondary
 * Glass cards (.glass), gold buttons (.btn-gold), alternating navy bands with soft glows.
 */

const ICONS = { classroom: ClassroomIcon, pulse: PulseIcon, chat: ChatBubbleIcon, journal: JournalIcon } as const;
const WA_ENQUIRY = 'Hi, I want to know about the Trading & Investing Mentorship Program and the next batch.';

export const btn = {
  primary: 'btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 font-semibold',
  glass: 'btn-glass inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 font-semibold',
  ghostDark: 'btn-glass inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 font-semibold',
  ghostLight: 'btn-glass inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 font-semibold',
};

type Tone = 'dark' | 'light';

/* ───────── Shared bits ───────── */

export function SectionHead({ title, lead, id, className, center }: { title: string; lead?: string; tone?: Tone; id?: string; className?: string; center?: boolean }) {
  return (
    <div data-reveal className={cn('max-w-2xl', center && 'mx-auto text-center', className)}>
      <span className={cn('gold-rule block w-16', center && 'mx-auto')} aria-hidden="true" />
      <h2 id={id} className="text-gradient-light mt-5 text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] sm:text-[2.75rem]">
        {title}
      </h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{lead}</p>}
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

/** Mentor photo with a slowly rotating gold-green halo. */
export function MentorPortrait({ className, priority, caption = true, halo = true }: { className?: string; priority?: boolean; caption?: boolean; halo?: boolean }) {
  return (
    <div className={cn('relative', className)}>
      {halo && (
        <div aria-hidden="true" className="absolute -inset-[2px] overflow-hidden rounded-[1.65rem]">
          <div className="portrait-halo absolute -inset-[60%] opacity-70" />
        </div>
      )}
      <div className="relative h-full w-full overflow-hidden rounded-block bg-navy-850">
        {mentor.photo ? (
          <Image src={mentor.photo} alt={`${mentor.name}, ${mentor.role} at Buuy The Dip`} fill sizes="(min-width: 1024px) 520px, 90vw" className="object-cover object-top" priority={priority} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 200 220" className="h-3/5 w-auto text-navy-700" aria-hidden="true">
              <circle cx="100" cy="72" r="44" fill="currentColor" />
              <path d="M18 220c4-52 40-86 82-86s78 34 82 86" fill="currentColor" />
            </svg>
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950/90 to-transparent" />
        {caption && (
          <div className="glass-strong absolute inset-x-3 bottom-3 rounded-2xl px-4 py-3">
            <p className="font-bold text-white">{mentor.name}</p>
            <p className="text-sm text-gold-light">NISM-certified mentor · {mentor.role}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Credentials({ className }: { tone?: Tone; className?: string }) {
  return (
    <dl className={cn('grid grid-cols-3 gap-2 sm:gap-3', className)}>
      {mentor.credentials.map((c) => (
        <div key={c.label} className="glass flex flex-col rounded-2xl p-3.5 sm:p-5">
          <dt className="order-2 mt-1 text-xs leading-snug text-ink-muted sm:text-sm">{c.label}</dt>
          <dd className="text-gradient-gold order-1 text-xl font-extrabold tracking-tight sm:text-3xl">
            <CountUp value={c.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function SwipeHint() {
  return (
    <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-subtle sm:hidden" aria-hidden="true">
      Swipe to see more
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </p>
  );
}

function Check() {
  return (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sea/15 text-sea">
      <CheckIcon className="h-3.5 w-3.5" />
    </span>
  );
}

/* ───────── Key facts ───────── */

export function KeyFacts() {
  const program = programs.find((p) => p.flagship) ?? programs[0];
  const facts = [
    { icon: ClassroomIcon, label: 'Format', value: program.mode ?? 'Classroom + live market' },
    { icon: UserIcon, label: 'Designed for', value: 'Beginners & part-time traders' },
    { icon: CalendarIcon, label: 'Next batch', value: program.nextBatch ?? 'Enrolling now' },
    { icon: AwardIcon, label: 'Mentor', value: 'Ritesh Kumar, NISM XV' },
  ];
  return (
    <section className="lux-bg" aria-label="Program key facts">
      <div className="container py-8">
        <dl className="glass grid grid-cols-2 rounded-block lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.label} className={cn('flex items-center gap-3 p-4 sm:gap-4 sm:p-6', i % 2 === 1 && 'border-l border-white/[0.08]', i >= 2 && 'border-t border-white/[0.08] lg:border-t-0', i === 2 && 'lg:border-l')}>
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold sm:flex">
                <f.icon className="h-5 w-5" />
              </span>
              <div className="flex flex-col">
                <dt className="order-1 text-xs text-ink-subtle sm:text-sm">{f.label}</dt>
                <dd className="order-2 mt-0.5 text-sm font-semibold leading-snug text-white sm:text-base">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────── What's included ───────── */

export function Highlights() {
  return (
    <section className="lux-bg" aria-labelledby="included-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="included-heading" title="What’s included" lead="Everything you need to go from learning concepts to applying them with discipline." />
        <ul data-reveal-stagger className="m-carousel mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          {highlights.map((h, i) => {
            const Icon = ICONS[h.icon];
            return (
              <li
                key={h.title}
                className={cn(
                  'glass glass-hover spotlight flex flex-col rounded-block p-6',
                  i === 0 && 'lg:col-span-2 lg:row-span-2 lg:p-9',
                  i === 3 && 'lg:col-span-2',
                )}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(243,216,148,.2),rgba(214,168,79,.06))] text-gold ring-1 ring-gold/25">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className={cn('mt-6 font-bold tracking-tight text-white', i === 0 ? 'text-lg lg:text-3xl' : 'text-lg')}>{h.title}</h3>
                <p className={cn('mt-2 leading-relaxed text-ink-muted', i === 0 ? 'text-[15px] lg:text-lg' : 'text-[15px]')}>{h.desc}</p>
                {i === 0 && <DipLine className="my-6 hidden h-32 w-full lg:block" muted="#AAB6C6" />}
                <ul className="mt-auto space-y-2.5 border-t border-white/[0.08] pt-5">
                  {h.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm text-ink-muted">
                      <Check />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <SwipeHint />
      </div>
    </section>
  );
}

/* ───────── Quick callback ───────── */

export function QuickCallback() {
  return (
    <section className="lux-bg" aria-labelledby="callback-heading">
      <div className="container py-10">
        <div className="glass grid items-center gap-8 rounded-block p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <h2 id="callback-heading" className="text-3xl font-bold leading-tight tracking-[-0.03em] text-white">
              Not sure where to start? Talk to a course advisor.
            </h2>
            <p className="mt-3 text-ink-muted">Leave your name and number. We’ll call you back about the programme and batch timings.</p>
          </div>
          <LeadForm form="enquiry" compact defaultInterest="Mentorship Program" submitLabel="Request a callback" />
        </div>
      </div>
    </section>
  );
}

/* ───────── Program facts / section (used on courses page) ───────── */

export function ProgramFacts({ program }: { program: Program; tone?: Tone }) {
  const rows: [string, string | null][] = [
    ['Duration', program.duration],
    ['Format', program.mode],
    ['Batch timings', program.batchTimings],
    ['Language', program.language],
    ['Next batch', program.nextBatch],
  ];
  const filled = rows.filter(([, v]) => v);
  if (filled.length === 0)
    return (
      <div className="rounded-2xl bg-white/[0.04] p-4 text-sm leading-relaxed text-ink-muted ring-1 ring-white/[0.08]">
        Batch timings and admission details are shared in your free counselling session.
      </div>
    );
  return (
    <dl className="divide-y divide-white/[0.08] text-sm">
      {filled.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-ink-muted">{k}</dt>
          <dd className="text-right font-semibold text-white">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProgramSection({ showLink = true }: { showLink?: boolean }) {
  const program = programs.find((p) => p.flagship) ?? programs[0];
  return (
    <section id="program" className="lux-bg scroll-mt-20" aria-labelledby="program-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="program-heading" title="One program. A clear path to independence." lead={program.tagline} />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div data-reveal className="glass rounded-block p-7 sm:p-10">
            <span className="inline-flex rounded-lg bg-[linear-gradient(135deg,#F3D894,#D6A84F)] px-2.5 py-1 text-xs font-bold text-navy">Flagship program</span>
            <h3 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-white">{program.name}</h3>
            <p className="mt-3 text-ink-muted">{program.forWho}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {program.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[15px] leading-snug text-ink-muted">
                  <Check />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="glass-strong flex flex-col rounded-block p-7 sm:p-10">
            <p className="text-lg font-bold text-white">Program details</p>
            <div className="mt-3">
              <ProgramFacts program={program} />
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <a href="#enrol" className={btn.primary}>
                Apply now
              </a>
              <BrochureDownload variant="outline" className="rounded-xl" />
              {showLink && (
                <Link href="/courses" className="mt-1 text-center text-sm text-ink-muted hover:text-white">
                  See the full program
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Program overview ───────── */

function OverviewArt({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`ov-g-${kind}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2EE07F" />
          <stop offset="1" stopColor="#02AE51" />
        </linearGradient>
        <radialGradient id={`ov-glow-${kind}`} cx=".8" cy=".1" r=".9">
          <stop offset="0" stopColor="#D6A84F" stopOpacity=".28" />
          <stop offset="1" stopColor="#D6A84F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill="#0E1928" />
      <rect width="320" height="180" fill={`url(#ov-glow-${kind})`} />
      {kind === 'classroom' && (
        <g>
          <rect x="70" y="30" width="180" height="100" rx="10" fill="#18273B" stroke="#2E425E" />
          <path d="M88 108 L120 84 L140 98 L170 66 L190 78 L232 48" fill="none" stroke={`url(#ov-g-${kind})`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="140" cy="98" r="5" fill="#D6A84F" />
          <rect x="150" y="130" width="20" height="18" fill="#25374E" />
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} cx={100 + k * 40} cy="162" r="9" fill="#25374E" />
          ))}
        </g>
      )}
      {kind === 'review' && (
        <g>
          <rect x="90" y="24" width="140" height="134" rx="12" fill="#18273B" stroke="#2E425E" />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <rect x="108" y={46 + k * 26} width="16" height="16" rx="4" fill={k < 3 ? '#03CE60' : '#2E425E'} />
              {k < 3 && <path d={`M111 ${54 + k * 26} l3 3 l6 -6`} stroke="#101C2C" strokeWidth="2" fill="none" strokeLinecap="round" />}
              <rect x="134" y={50 + k * 26} width={70 - k * 8} height="8" rx="4" fill="#2E425E" />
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
    <section id="overview" className="lux-bg-alt scroll-mt-20" aria-labelledby="overview-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="overview-heading" title="Program overview" lead="Learn the concepts, practise them under a mentor’s eye, and leave with a plan that is yours." />
        <div data-reveal-stagger className="m-carousel mt-12 grid gap-4 md:grid-cols-3">
          {overview.map((o) => (
            <article key={o.title} className="glass glass-hover spotlight group flex flex-col overflow-hidden rounded-block">
              <div className="aspect-[16/9] overflow-hidden">
                <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                  <OverviewArt kind={o.art} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-semibold text-gold">{o.label}</p>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-white">{o.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{o.desc}</p>
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                  {o.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm text-ink-muted">
                      <Check />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <SwipeHint />
      </div>
    </section>
  );
}

/* ───────── Curriculum ───────── */

export function Journey({ title = 'Curriculum' }: { title?: string; tone?: Tone }) {
  return (
    <section id="curriculum" className="lux-bg scroll-mt-20" aria-labelledby="journey-heading">
      <div className="container py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="journey-heading" title={title} lead="Six modules in four tracks. Each builds on the last, and every concept is practised on live charts." />
          <BrochureDownload variant="outline" label="Download full syllabus" className="rounded-xl" />
        </div>
        <CurriculumTabs />
      </div>
    </section>
  );
}

/* ───────── Mentor ───────── */

export function MentorSection({ media = 'photo' }: { media?: 'photo' | 'reel' }) {
  return (
    <section id="mentor" className="lux-bg-alt relative scroll-mt-20 overflow-hidden" aria-labelledby="mentor-heading">
      <div className="container grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[440px_1fr]">
        <div data-reveal>
          {media === 'reel' && heroVideo.instagramId ? (
            <div className="glass mx-auto max-w-sm rounded-block p-3">
              <InstagramReel id={heroVideo.instagramId} title={heroVideo.title} className="h-[560px] w-full" />
              <p className="px-2 pb-1 pt-4 text-sm font-semibold text-white">{heroVideo.title}</p>
            </div>
          ) : (
            <MentorPortrait className="mx-auto aspect-[4/5] w-full max-w-sm lg:max-w-none" />
          )}
        </div>
        <div>
          <SectionHead id="mentor-heading" title="Learn from someone who trades, not just teaches" />
          <div data-reveal className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {mentor.bio.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <Credentials className="mt-10 max-w-xl" />
          {mentor.certificates.length > 0 && <p className="mt-6 text-sm text-ink-subtle">Certifications: {mentor.certificates.join(', ')}</p>}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/about" className={btn.glass}>
              More about Ritesh sir
            </Link>
            <WhatsAppButton message="Hi, I would like to learn trading with Ritesh sir." label="Talk to us on WhatsApp" className="h-12 rounded-xl px-6" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Personas ───────── */

export function Personas() {
  return (
    <section className="lux-bg" aria-labelledby="personas-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="personas-heading" title="Where are you starting from?" lead="Pick the one that sounds like you and talk to us about the right batch." />
        <div data-reveal-stagger className="m-carousel mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((p) => (
            <div key={p.title} className="glass glass-hover spotlight flex flex-col rounded-block p-6">
              <h3 className="text-xl font-bold tracking-tight text-white">{p.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-muted">{p.desc}</p>
              <WhatsAppLink message={p.message} className="btn-glass mt-6 inline-flex h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold">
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
      <span className={cn('inline-flex h-8 w-8 items-center justify-center rounded-lg', highlight ? 'bg-[linear-gradient(135deg,#F3D894,#D6A84F)] text-navy' : 'bg-sea/15 text-sea')}>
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
    <section className="lux-bg-alt" aria-labelledby="compare-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="compare-heading" title="Why not just follow tips or watch videos?" lead="Both are cheaper today and expensive later. Here’s the difference." />
        <div data-reveal className="glass relative mt-12 overflow-x-auto rounded-block">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Comparison of Buuy The Dip mentorship with tip groups and self-learning</caption>
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th scope="col" className="p-5">
                  <span className="sr-only">Feature</span>
                </th>
                {comparison.columns.map((c, i) => (
                  <th key={c} scope="col" className={cn('p-5 text-center text-base font-bold', i === 0 ? 'bg-gold/[0.12] text-gold-light' : 'text-ink-muted')}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {comparison.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="p-5 font-medium text-white">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={cn('p-5 text-center', i === 0 && 'bg-gold/[0.06]')}>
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
  const icons = [UserIcon, JournalIcon, PulseIcon, ShieldIcon];
  return (
    <section className="lux-bg" aria-labelledby="why-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="why-heading" title="What you get that a YouTube playlist can’t give you" />
        <div data-reveal-stagger className="m-carousel mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => {
            const Icon = icons[i % 4];
            return (
              <div key={w.title} className="glass glass-hover spotlight rounded-block p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/25">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-white">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{w.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── Philosophy ───────── */

export function Philosophy() {
  return (
    <section className="lux-bg" aria-labelledby="philosophy-heading">
      <div className="container py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead id="philosophy-heading" title="Our philosophy" lead="Why we teach the way we do, and why we will never sell you tips." />
            <div className="glass mt-10 hidden rounded-block p-6 lg:block">
              <DipLine className="h-40 w-full" muted="#AAB6C6" />
              <p className="mt-4 text-sm text-ink-muted">The dip is where most traders panic. A plan is what lets you act calmly.</p>
            </div>
          </div>
          <div data-reveal-stagger className="grid gap-4 sm:grid-cols-2">
            {philosophy.map((p, i) => (
              <div key={p.title} className={cn('rounded-block p-6', i === 0 ? 'glass-strong sm:col-span-2' : 'glass glass-hover spotlight')}>
                <h3 className={cn('text-xl font-bold tracking-tight', i === 0 ? 'text-gradient-gold' : 'text-white')}>{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── The trader's edge ───────── */

export function TradersEdge() {
  return (
    <section className="lux-bg-alt relative overflow-hidden" aria-labelledby="edge-heading">
      <div className="container relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead id="edge-heading" title="The trader’s edge" lead="What changes after the program: not a secret indicator, but how you make decisions." />
          <div data-reveal className="glass mt-10 rounded-block p-6">
            <DipLine className="h-36 w-full" muted="#AAB6C6" />
            <p className="mt-3 text-sm text-ink-muted">Most traders panic in the dip. A trader with a plan already knows what to do.</p>
          </div>
        </div>
        <ul data-reveal-stagger className="space-y-3">
          {edge.map((e) => (
            <li key={e.title} className="glass glass-hover spotlight flex gap-4 rounded-2xl p-5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#F3D894,#D6A84F)]">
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

/* ───────── Centre gallery ───────── */

export function CentreGallery() {
  if (centre.photos.every((p) => !p.src)) return null; // shown once real photos are added
  return (
    <section className="lux-bg" aria-labelledby="centre-heading">
      <div className="container py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="centre-heading" title="Inside our centre" lead="Classroom sessions, live-market practice and batch reviews, all in one place." />
          {centre.address && <p className="max-w-xs text-sm text-ink-muted">{centre.address}</p>}
        </div>
        <div className="mt-12 grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
          {centre.photos
            .filter((p) => p.src)
            .map((p, i) => (
              <figure key={i} className={cn('relative overflow-hidden rounded-block', i === 0 && 'col-span-2 row-span-2')}>
                <Image src={p.src!} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </figure>
            ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Videos ───────── */

export function Videos({ skipHero = false, title = 'See it for yourself', lead = 'Ritesh sir in class, and a student in their own words.' }: { skipHero?: boolean; title?: string; lead?: string }) {
  const real = videos.filter((v) => (v.instagramId || v.youtubeId) && !(skipHero && v.instagramId === heroVideo.instagramId));
  if (real.length === 0) return null; // shown once real videos are added
  return (
    <section id="videos" className="lux-bg scroll-mt-20" aria-labelledby="videos-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="videos-heading" center title={title} lead={lead} />
        <div data-reveal-stagger className={cn('mx-auto mt-12 grid max-w-4xl gap-6', real.length > 1 && 'md:grid-cols-2')}>
          {real.map((v) => (
            <figure key={v.title} className="glass glass-hover spotlight rounded-block p-3">
              {v.instagramId ? (
                <InstagramReel id={v.instagramId} title={v.title} className="mx-auto h-[560px] max-w-[380px] sm:h-[620px]" />
              ) : (
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              )}
              <figcaption className="px-3 pb-3 pt-5">
                <span className="block text-lg font-bold text-white">{v.title}</span>
                {v.desc && <span className="mt-1 block text-[15px] text-ink-muted">{v.desc}</span>}
              </figcaption>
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
    <section className="lux-bg-alt" aria-labelledby="testimonials-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="testimonials-heading" title="What our students say" lead="In their own words: what they learned and how their approach to the market changed." />
        <div data-reveal-stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials
            .filter((t) => !t.placeholder)
            .map((t, i) => (
              <figure key={i} className="glass glass-hover spotlight flex flex-col rounded-block p-7">
                <svg viewBox="0 0 32 24" className="h-6 w-8 text-gold" fill="currentColor" aria-hidden="true">
                  <path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19z" />
                </svg>
                <blockquote className="mt-4 flex-1 text-[17px] leading-relaxed text-white/85">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {t.photo ? (
                    <Image src={t.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-xl object-cover" />
                  ) : (
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 font-semibold text-gold">{t.name.charAt(0)}</span>
                  )}
                  <span>
                    <span className="block font-semibold text-white">{t.name}</span>
                    <span className="block text-sm text-ink-muted">{[t.role, t.city].filter(Boolean).join(', ')}</span>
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
    <section className="lux-bg-alt" aria-labelledby="admission-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="admission-heading" title="How to join" lead="Four steps, starting with a free counselling session." />
        <ol data-reveal-stagger className="m-carousel mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {admissionSteps.map((st, i) => (
            <li key={st.title} className={cn('relative rounded-block p-6', i === 0 ? 'glass-strong ring-1 ring-gold/30' : 'glass glass-hover spotlight')}>
              <span className={cn('flex h-10 w-10 items-center justify-center rounded-xl font-bold', i === 0 ? 'bg-[linear-gradient(135deg,#F3D894,#D6A84F)] text-navy' : 'bg-white/[0.06] text-gold')}>{i + 1}</span>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-white">{st.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{st.desc}</p>
            </li>
          ))}
        </ol>
        <SwipeHint />
        <div className="mt-8">
          <a href="#enrol" className={btn.primary}>
            Book Your Free Counselling Session
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */

export function AcademyFaq() {
  return (
    <section className="lux-bg" aria-labelledby="faq-heading">
      <div className="container grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead id="faq-heading" title="Questions before you join" />
        <div data-reveal-stagger className="space-y-3">
          {academyFaqs.map((f) => (
            <details key={f.q} className="faq glass group rounded-2xl px-6 open:border-gold/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-semibold text-white marker:hidden sm:text-lg">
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

/* ───────── Disclaimer (compact) ───────── */

export function DisclaimerBlock() {
  return (
    <div className="glass mt-4 rounded-2xl p-5 sm:p-6">
      <p className="flex items-center gap-2 text-sm font-bold text-white">
        <ShieldIcon className="h-4 w-4 text-gold" /> Important disclaimer
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-subtle sm:text-sm">
        Buuy The Dip Academy provides trading and investing education only. We do not provide stock tips, buy or sell calls, portfolio management
        or investment advice, and we do not promise or guarantee any returns. Trading and investing in securities, especially derivatives, involves
        substantial risk of loss. Please make your own decisions and consult a SEBI-registered investment adviser where appropriate.
      </p>
    </div>
  );
}

/* ───────── Admissions (apply) ───────── */

export function EnrolSection() {
  const contact = [
    admissions.hours && { icon: ClockIcon, label: 'Admissions desk', value: admissions.hours },
    centre.address && { icon: MapPinIcon, label: 'Centre', value: centre.address },
    admissions.phone && { icon: ChatBubbleIcon, label: 'Phone', value: admissions.phone },
  ].filter(Boolean) as { icon: typeof ClockIcon; label: string; value: string }[];
  return (
    <section id="enrol" className="lux-hero relative scroll-mt-20 overflow-hidden" aria-labelledby="enrol-heading">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div className="container relative py-20 sm:py-28">
        <div data-reveal className="glass-strong grid overflow-hidden rounded-[2rem] lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col p-7 sm:p-10 lg:p-12">
            <SectionHead
              id="enrol-heading"
              title="Book your free counselling session"
              lead="Talk to our team about your goals, the programme and the right batch for you. We will call you back to schedule your session."
            />
            <ul className="mt-8 space-y-3 text-ink-muted">
              {['Discuss your goals with our team', 'Understand the four-month programme', 'Find the batch that suits you'].map((b) => (
                <li key={b} className="flex gap-3">
                  <Check />
                  {b}
                </li>
              ))}
            </ul>
            {contact.length > 0 && (
              <dl className="mt-8 space-y-4 border-t border-white/[0.08] pt-8">
                {contact.map((c) => (
                  <div key={c.label} className="flex gap-3">
                    <c.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <dt className="text-sm text-ink-subtle">{c.label}</dt>
                      <dd className="text-white">
                        {c.label === 'Phone' ? (
                          <a href={`tel:${c.value.replace(/[^\d+]/g, '')}`} className="font-semibold text-gold-light hover:underline">
                            {c.value}
                          </a>
                        ) : (
                          c.value
                        )}
                      </dd>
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
          <div className="border-t border-white/[0.08] bg-navy-950/40 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
            <p className="text-lg font-bold text-white">Your details</p>
            <p className="mt-1 text-sm text-ink-muted">We usually call back within one working day.</p>
            <div className="mt-6">
              <LeadForm form="enquiry" defaultInterest="Free Counselling Session" submitLabel="Book My Free Counselling Session" />
            </div>
          </div>
        </div>
        <DisclaimerBlock />
      </div>
    </section>
  );
}
