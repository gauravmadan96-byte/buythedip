import Link from 'next/link';
import { centre, journey, mentor, modules, programStats } from '@/lib/content/academy';
import { site, whatsappLink } from '@/lib/site';
import { cn } from '@/lib/utils';
import { ArrowRightIcon, CheckIcon } from '../Icons';
import { StockSearch } from '../StockSearch';
import { CountUp } from '../ux/CountUp';
import { CalendarIcon, ClockIcon, MapPinIcon, PulseIcon, ShieldIcon } from './icons';
import { SectionHead, btn } from './sections';

const COUNSEL = 'Book Your Free Counselling Session';

/* ───────── At a glance: big numbers ───────── */

export function ProgramStats() {
  const stats = [...programStats.slice(0, 2), { value: mentor.credentials[2].value, label: mentor.credentials[2].label }, programStats[3]];
  return (
    <section className="lux-bg" aria-label="Programme at a glance">
      <div className="container py-8 sm:py-10">
        <dl className="glass grid grid-cols-2 overflow-hidden rounded-block lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={cn('flex flex-col p-5 sm:p-7', i % 2 === 1 && 'border-l border-white/[0.08]', i >= 2 && 'border-t border-white/[0.08] lg:border-t-0', i === 2 && 'lg:border-l')}>
              <dt className="order-2 mt-1 text-xs leading-snug text-ink-muted sm:text-sm">{s.label}</dt>
              <dd className="text-gradient-gold order-1 text-3xl font-extrabold tracking-tight sm:text-5xl">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────── The four-month journey (visual timeline) ───────── */

export function JourneyTimeline() {
  return (
    <section id="journey" className="lux-bg-alt relative scroll-mt-24 overflow-hidden" aria-labelledby="journey-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="journey-heading" title="Your four-month journey" lead="From your first class to your own market framework." />

        <div data-reveal className="mt-10 flex items-center gap-3 text-sm text-ink-muted">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sea/15 text-sea">
            <CheckIcon className="h-4 w-4" />
          </span>
          <span>
            <strong className="font-semibold text-white">Start:</strong> {journey.start}
          </span>
        </div>

        <div className="relative mt-6">
          {/* progress rail: vertical on phones, horizontal on desktop */}
          <div aria-hidden="true" className="absolute bottom-6 left-[1.4rem] top-6 w-0.5 bg-[linear-gradient(180deg,#03CE60,#D6A84F)] lg:hidden" />
          <div aria-hidden="true" className="absolute left-6 right-6 top-[1.4rem] hidden h-0.5 bg-[linear-gradient(90deg,#03CE60,#D6A84F_50%,#F3D894)] lg:block" />

          <ol data-reveal-stagger className="relative grid gap-4 lg:grid-cols-4 lg:gap-5">
            {journey.phases.flatMap((ph, pi) =>
              ph.months.map((m) => (
                <li key={m.n} className="relative pl-16 lg:pl-0 lg:pt-16">
                  <span
                    className={cn(
                      'absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-extrabold shadow-[0_10px_30px_-10px_rgba(214,168,79,.6)] ring-4 ring-[#0E1926]',
                      pi === 0 ? 'bg-[linear-gradient(135deg,#2EE07F,#02AE51)] text-navy' : 'bg-[linear-gradient(135deg,#F3D894,#D6A84F)] text-navy',
                    )}
                  >
                    {String(m.n).padStart(2, '0')}
                  </span>
                  <div className="glass glass-hover spotlight rounded-block p-5 sm:p-6">
                    <p className={cn('text-xs font-semibold', pi === 0 ? 'text-sea' : 'text-gold')}>
                      Month {m.n} · {pi === 0 ? 'Classroom' : 'Practical'}
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-white">{m.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{m.desc}</p>
                  </div>
                </li>
              )),
            )}
          </ol>

          <div className="mt-4 hidden grid-cols-2 gap-5 lg:grid" aria-hidden="true">
            {journey.phases.map((ph, pi) => (
              <div key={ph.name} className={cn('rounded-xl px-4 py-2 text-center text-sm font-semibold', pi === 0 ? 'bg-sea/10 text-sea' : 'bg-gold/10 text-gold')}>
                {ph.name}
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="mt-8 flex items-center gap-3 text-sm text-ink-muted">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
            <CheckIcon className="h-4 w-4" />
          </span>
          <span>
            <strong className="font-semibold text-white">Finish:</strong> {journey.end}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ───────── Programme: modules (curriculum merged in) ───────── */

export function ProgramModules() {
  return (
    <section id="program" className="lux-bg scroll-mt-24" aria-labelledby="program-heading">
      <div className="container py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="program-heading" title="What you will learn" lead="Five core modules across 24 live classes, then two months of practical mentorship." />
          <a href="#enrol" className={btn.glass}>
            {COUNSEL}
          </a>
        </div>
        <ol data-reveal-stagger className="mt-12 grid gap-3 lg:grid-cols-2">
          {modules.map((m, i) => (
            <li key={m.title} className={cn(i === modules.length - 1 && modules.length % 2 === 1 && 'lg:col-span-2')}>
              <details className="faq glass spotlight group h-full rounded-block open:border-gold/35" open={i === 0}>
                <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-4 p-5 marker:hidden sm:p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] text-lg font-bold text-gold ring-1 ring-gold/25 transition-colors group-open:bg-[linear-gradient(135deg,#F3D894,#D6A84F)] group-open:text-navy">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="block text-lg font-bold tracking-tight text-white">{m.title}</span>
                    <span className="mt-0.5 block text-sm text-ink-muted">{m.topics.length} sessions</span>
                  </span>
                  <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                    <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-gold" />
                    <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-gold transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>
                <div className="px-5 pb-6 sm:px-6">
                  <p className="text-[15px] leading-relaxed text-ink-muted">{m.desc}</p>
                  <ul className="mt-4 space-y-2.5">
                    {m.topics.map((t) => (
                      <li key={t} className="flex gap-2.5 text-[15px] text-white/85">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea" />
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

/* ───────── Technical Analysis tool spotlight ───────── */

const toolFeatures = [
  { icon: PulseIcon, title: 'Charts & market summary', desc: 'Interactive price charts with a plain-language summary of trend and momentum.' },
  { icon: CalendarIcon, title: 'Daily, weekly & monthly', desc: 'Switch timeframes to see short-term moves and the bigger picture.' },
  { icon: ClockIcon, title: 'Technical indicators', desc: 'RSI, MACD, moving averages, Bollinger Bands, support and resistance.' },
  { icon: CheckIcon, title: '“How to read it” guide', desc: 'Every indicator explained in simple words, right next to the chart.' },
  { icon: ShieldIcon, title: 'Position size calculator', desc: 'Work out quantity and maximum loss before you place a trade.', href: '/position-size-calculator' },
];

export function TechToolSpotlight() {
  return (
    <section id="tools" className="lux-bg-alt relative scroll-mt-24 overflow-hidden" aria-labelledby="tools-heading">
      <div className="container py-20 sm:py-28">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="contents lg:block">
            <div className="order-1">
            <span className="inline-flex rounded-lg bg-[linear-gradient(135deg,#2EE07F,#02AE51)] px-2.5 py-1 text-xs font-bold text-navy">Free tool · No sign-up</span>
            <SectionHead id="tools-heading" className="mt-4" title="Free Technical Analysis Tool" lead="Analyse any NSE, BSE or US stock in seconds, the same way we teach it in class." />
            </div>
            <ul data-reveal-stagger className="order-3 space-y-2 lg:mt-8 lg:space-y-3">
              {toolFeatures.map((f) => {
                const inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/25">
                      <f.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 font-semibold text-white">
                        {f.title}
                        {f.href && <ArrowRightIcon className="h-4 w-4 text-gold" />}
                      </span>
                      <span className="mt-0.5 hidden text-sm leading-relaxed text-ink-muted sm:block">{f.desc}</span>
                    </span>
                  </>
                );
                return (
                  <li key={f.title}>
                    {f.href ? (
                      <Link href={f.href} className="glass glass-hover spotlight flex gap-4 rounded-2xl p-4">
                        {inner}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl px-1 py-2 sm:items-start sm:p-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div data-reveal className="glass-strong spotlight order-2 rounded-block p-5 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xl font-bold text-white">Try it now</p>
            <p className="mt-1 text-sm text-ink-muted">Type a company name or ticker, e.g. Reliance, TCS, Infosys.</p>
            <div className="mt-5">
              <StockSearch defaultTool="technical" />
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
              <span>Includes:</span>
              {['Daily, weekly & monthly charts', 'Indicators', 'How to read it'].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <CheckIcon className="h-3.5 w-3.5 text-sea" />
                  {t}
                </span>
              ))}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/technical-analysis" className={cn(btn.primary, 'h-11 text-sm')}>
                Open the tool <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/fundamental-analysis" className={cn(btn.glass, 'h-11 text-sm')}>
                Fundamental analysis
              </Link>
            </div>
            <p className="mt-4 text-xs text-ink-subtle">Educational analysis only. Not a recommendation to buy or sell.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Contact strip (phone, WhatsApp, address) ───────── */

export function ContactStrip() {
  const tel = site.contact.phone.replace(/[^\d+]/g, '');
  const wa = whatsappLink('Hi, I want to book a free counselling session at Buuy The Dip.');
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-3">
      {site.contact.phone && (
        <a href={`tel:${tel}`} className="glass glass-hover flex items-center gap-3 rounded-2xl p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
            </svg>
          </span>
          <span>
            <span className="block text-xs text-ink-subtle">Call the academy</span>
            <span className="block font-semibold text-white">{site.contact.phone}</span>
          </span>
        </a>
      )}
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className="glass glass-hover flex items-center gap-3 rounded-2xl p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2s-1 .3-3.3-.7a11.4 11.4 0 01-4.4-3.9c-.3-.5-1.2-1.7-1.2-3.2s.8-2.2 1-2.5a1.1 1.1 0 01.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1a.6.6 0 010 .5l-.4.6-.4.5c-.1.1-.3.3-.1.6a8.3 8.3 0 001.5 1.9 7.5 7.5 0 002.2 1.4c.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1 .5.3a2.4 2.4 0 01-.2 1.4z" />
            </svg>
          </span>
          <span>
            <span className="block text-xs text-ink-subtle">WhatsApp</span>
            <span className="block font-semibold text-white">Chat with our team</span>
          </span>
        </a>
      )}
      {centre.address && (
        <a href={centre.mapUrl ?? '#'} target="_blank" rel="noopener noreferrer" className={cn('glass glass-hover flex items-center gap-3 rounded-2xl p-4', !wa && 'sm:col-span-2')}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
            <MapPinIcon className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-xs text-ink-subtle">Visit the academy</span>
            <span className="block truncate font-semibold text-white">{centre.locality}</span>
          </span>
        </a>
      )}
    </div>
  );
}

