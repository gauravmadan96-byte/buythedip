import Image from 'next/image';
import Link from 'next/link';
import { HeroChart, Sparkline } from '@/components/home/HeroChart';
import { ArrowRightIcon, CheckIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { StockSearch } from '@/components/StockSearch';
import { ProgressBar, ScoreGauge } from '@/components/stock/ui';
import { TopicArt } from '@/components/TopicArt';
import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
import { learnTopics } from '@/lib/content/learn';
import { staticPages } from '@/lib/content/pages';
import { curatedWithSlugs, displayTicker } from '@/lib/content/stocks';
import { formatPct } from '@/lib/format';
import { getHomeData, type HomeData } from '@/lib/home';
import { webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

// Live sections refresh every 15 minutes (ISR); the page itself stays static HTML.
export const revalidate = 900;

const page = staticPages.home;

export const metadata = buildMetadata({
  title: `${site.name}: ${page.title}`,
  absoluteTitle: true,
  description: page.description,
  path: page.path,
  index: page.indexable,
});

export default async function HomePage() {
  const data = await getHomeData();
  return (
    <>
      <JsonLd data={webPageSchema({ name: page.title, description: page.description, path: '/' })} />
      <Hero hero={data.hero} />
      <Toolkit featured={data.featured} />
      <Safety />
      <HowItWorks />
      <Learn />
      <Classes />
      <Faq />
      <FinalCta />
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

const tryStocks = ['RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'AAPL'].map((sym) => curatedWithSlugs.find((s) => s.symbol === sym)!);

function Hero({ hero }: { hero: HomeData['hero'] }) {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16">
      {/* soft aurora behind the headline */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(31,178,122,.22),transparent)] blur-2xl" />
      <div className="container relative pb-4 pt-12 sm:pt-16">
        <h1 className="max-w-4xl font-display text-[2.8rem] font-bold leading-[1.0] tracking-[-0.035em] text-white [font-stretch:94%] sm:text-7xl lg:text-[5.25rem]">
          Invest safely. Understand what you own.
        </h1>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-14">
          <div className="order-2 lg:order-1">
            <StockSearch />
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-ink-subtle">
              <span>Try</span>
              {tryStocks.map((s) => (
                <Link
                  key={s.symbol}
                  href={`/fundamental-analysis/${s.slug}`}
                  className="rounded-full border border-navy-700 bg-navy-900/70 px-3 py-1 text-ink-muted transition-colors hover:border-sea/50 hover:text-white"
                >
                  {displayTicker(s.symbol)}
                </Link>
              ))}
            </p>
          </div>
          <p className="order-1 text-lg leading-relaxed text-ink-muted lg:order-2 lg:pt-14">
            Look up any NSE, BSE or US company and see, in plain language, what it does, how healthy it is and what could go wrong,
            before you put money in. No tips, no sign-up.
          </p>
        </div>
      </div>

      {hero && (
        <div className="container relative pb-16 pt-8">
          {hero.dip && (
            <p className="mb-5 max-w-2xl text-ink-muted">
              <span className="font-semibold text-white">Every market dips.</span> In the last year the {hero.label} fell{' '}
              {Math.abs(hero.dip.depth * 100).toFixed(1)}% from its high, then recovered. Investors who understood what they owned could sit
              through it calmly.
            </p>
          )}
          <div className="mb-2 flex items-baseline gap-3">
            <p className="font-display text-sm font-semibold text-white">{hero.label}</p>
            <p className="tabular-nums text-sm text-ink-muted">
              {hero.last.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              {hero.changePercent != null && (
                <span className={cn('ml-2', hero.changePercent >= 0 ? 'text-sea-light' : 'text-down')}>
                  {hero.changePercent >= 0 ? '+' : ''}
                  {hero.changePercent.toFixed(2)}% today
                </span>
              )}
            </p>
          </div>
          <HeroChart candles={hero.candles} dip={hero.dip} label={hero.label} latest={hero.last} />
        </div>
      )}
    </section>
  );
}

/* ───────────────────────── Toolkit (bento) ───────────────────────── */

function Toolkit({ featured }: { featured: HomeData['featured'] }) {
  return (
    <section className="border-t border-navy-700/60 bg-navy-900/60" aria-labelledby="toolkit-heading">
      <div className="container py-20">
        <div className="max-w-2xl">
          <h2 id="toolkit-heading" className="section-title">
            Know a company before you own it
          </h2>
          <p className="section-lead">Our tools explain a business the way a patient investor would look at it. Here is today’s example, built from real data.</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-6">
          {/* Fundamental preview */}
          <Link
            href={featured ? `/fundamental-analysis/${featured.slug}` : '/fundamental-analysis'}
            className="group rounded-3xl border border-navy-700/70 bg-navy p-6 transition-colors hover:border-sea/40 sm:p-8 lg:col-span-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold text-white">Fundamental analysis</h3>
                <p className="mt-1 text-ink-muted">Growth, profitability, debt, cash flow and valuation, scored out of 100.</p>
              </div>
              {featured && (
                <span className="rounded-full border border-navy-700 px-3 py-1 text-xs text-ink-muted">
                  Live: {featured.company.quote.name}
                </span>
              )}
            </div>
            {featured ? (
              <div className="mt-8 grid items-center gap-8 sm:grid-cols-[auto_1fr]">
                <ScoreGauge score={featured.report.score} label={featured.report.scoreLabel} size={150} />
                <div className="space-y-4">
                  {featured.report.categories.map((c) => (
                    <div key={c.category}>
                      <div className="flex justify-between text-sm">
                        <span className="text-ink-muted">{c.label}</span>
                        <span className="tabular-nums text-white">{c.max ? `${Math.round((c.pct ?? 0) * 25)} / 25` : 'n/a'}</span>
                      </div>
                      <ProgressBar value={c.pct} className="mt-1.5" />
                    </div>
                  ))}
                  <div className="grid grid-cols-3 gap-3 pt-2 text-sm">
                    {[
                      ['P/E', featured.report.metrics.pe.value?.toFixed(1)],
                      ['ROE', formatPct(featured.report.metrics.roe.value)],
                      featured.report.isFinancialSector
                        ? ['Div. yield', formatPct(featured.report.metrics.dividendYield.value, 2)]
                        : ['Debt/Equity', featured.report.metrics.debtToEquity.value?.toFixed(2)],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl bg-navy-950/60 px-3 py-2">
                        <p className="text-xs text-ink-subtle">{k}</p>
                        <p className="font-semibold tabular-nums text-white">{v ?? '—'}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Image src="/images/fundamental-preview.svg" alt="Example revenue and profit chart" width={560} height={300} className="mt-8 h-auto w-full rounded-xl" />
            )}
            <span className="mt-8 inline-flex items-center gap-1.5 font-semibold text-sea-light">
              {featured ? `Open the full ${displayTicker(featured.company.quote.symbol)} report` : 'Analyse a stock'}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Technical preview */}
          <Link
            href={featured ? `/technical-analysis/${featured.slug}` : '/technical-analysis'}
            className="group flex flex-col rounded-3xl border border-navy-700/70 bg-navy p-6 transition-colors hover:border-sea/40 sm:p-8 lg:col-span-2"
          >
            <h3 className="text-2xl font-semibold text-white">Technical analysis</h3>
            <p className="mt-1 text-ink-muted">Candlestick charts with RSI, MACD, moving averages and key levels.</p>
            {featured?.technical ? (
              <div className="mt-6 flex flex-1 flex-col">
                <Sparkline values={featured.closes} className="h-24 w-full" />
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">Trend</dt>
                    <dd className="font-semibold text-white">{featured.technical.trend.label}</dd>
                  </div>
                  <div>
                    <div className="flex justify-between">
                      <dt className="text-ink-muted">RSI (14)</dt>
                      <dd className="font-semibold tabular-nums text-white">{featured.technical.indicators.rsi?.toFixed(0) ?? '—'}</dd>
                    </div>
                    {featured.technical.indicators.rsi != null && (
                      <div className="relative mt-2 h-1.5 rounded-full bg-gradient-to-r from-sea/60 via-navy-700 to-down/60" aria-hidden="true">
                        <span
                          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-navy bg-white"
                          style={{ left: `${featured.technical.indicators.rsi}%` }}
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">Indicators</dt>
                    <dd className="font-semibold text-white">
                      {{ Bullish: 'Lean positive', Neutral: 'Mixed', Bearish: 'Lean negative' }[featured.technical.bias]}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <Image src="/images/technical-preview.svg" alt="Example candlestick chart" width={560} height={300} className="mt-6 h-auto w-full rounded-xl" />
            )}
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-sea-light">
              Open the chart <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* PDF */}
          <div className="relative overflow-hidden rounded-3xl border border-navy-700/70 bg-navy p-6 sm:p-8 lg:col-span-3">
            <h3 className="text-xl font-semibold text-white">A research report for any stock</h3>
            <p className="mt-2 max-w-sm text-ink-muted">
              Download a 4-page PDF with five years of financials, the score breakdown, a technical snapshot and a glossary.
            </p>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-6 hidden w-48 rotate-6 rounded-xl border border-navy-700 bg-white/95 p-4 shadow-2xl sm:block">
              <div className="h-8 rounded bg-navy" />
              <div className="mt-3 h-2 w-3/4 rounded bg-slate-300" />
              <div className="mt-2 h-2 w-1/2 rounded bg-slate-300" />
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="h-3 rounded-sm bg-slate-200" />
                ))}
              </div>
              <div className="mt-3 h-12 rounded bg-sea/30" />
            </div>
          </div>

          {/* Learn */}
          <Link href="/learn" className="group rounded-3xl border border-navy-700/70 bg-navy p-6 transition-colors hover:border-sea/40 sm:p-8 lg:col-span-3">
            <h3 className="text-xl font-semibold text-white">{learnTopics.length} free guides, beginner to confident</h3>
            <p className="mt-2 text-ink-muted">Learn the ideas behind every number: P/E, ROE, RSI, MACD, candlesticks and risk.</p>
            <div className="mt-6 flex gap-3">
              {learnTopics.slice(0, 4).map((t) => (
                <TopicArt key={t.slug} slug={t.slug} className="h-16 w-20 shrink-0" />
              ))}
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Safety ───────────────────────── */

const SEBI_STUDY = 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233506209.pdf';

const principles = [
  { title: 'We explain. You decide.', body: 'No buy or sell calls, no target prices, no tip groups. We show you what the numbers mean so the decision is yours.' },
  { title: 'Understand before you invest.', body: 'Know what the company sells, whether it earns real cash and how much debt it carries before a single rupee goes in.' },
  { title: 'Patience over leverage.', body: 'Steady investing in businesses you understand has a far better record for beginners than options and intraday trading.' },
];

function Safety() {
  return (
    <section className="container py-20" aria-labelledby="safety-heading">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <h2 id="safety-heading" className="section-title">
            Why we don’t give tips
          </h2>
          <p className="section-lead">
            Most people who chase quick trades lose money. SEBI’s own study of the derivatives market found that{' '}
            <strong className="font-semibold text-white">87.7% of individual F&amp;O traders made a net loss in FY26</strong>, losing
            ₹91,685 crore between them.
          </p>
          <p className="mt-3 text-xs text-ink-subtle">
            Source:{' '}
            <a href={SEBI_STUDY} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink-muted">
              SEBI, Profitability of Individual Traders in the Equity Derivatives Segment (FY25–FY26)
            </a>
          </p>
          <ul className="mt-10 space-y-6">
            {principles.map((p) => (
              <li key={p.title} className="border-l-2 border-sea/60 pl-5">
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-1 text-ink-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative rounded-[2rem] border border-navy-700/70 bg-navy p-8 sm:p-10">
          <p className="font-display text-[5.5rem] font-bold leading-none tracking-[-0.04em] text-down sm:text-[7rem]">
            9<span className="text-ink-subtle">/</span>10
          </p>
          <p className="mt-4 max-w-sm text-lg text-white">individual F&amp;O traders lost money in FY26.</p>
          <div className="mt-8 grid w-full max-w-[220px] grid-cols-10 gap-1" aria-hidden="true">
            {Array.from({ length: 100 }).map((_, i) => (
              <span key={i} className={cn('aspect-square rounded-full', i < 88 ? 'bg-down/70' : 'bg-sea-light')} />
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-subtle">Each dot is 1% of traders. Green dots made a profit.</p>
          <ButtonLink href="/start-here" className="mt-8 w-full rounded-full sm:w-auto">
            New to investing? Start here
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── How it works ───────────────────────── */

const steps = [
  { title: 'Search any company', body: 'Type a name or ticker. NSE, BSE and US listings are all covered.' },
  { title: 'Read the free analysis', body: 'A score, key ratios, the chart and risks, each explained in plain words.' },
  { title: 'Download the full report', body: 'Get a detailed PDF to keep, share or study offline.' },
];

function HowItWorks() {
  return (
    <section className="border-y border-navy-700/60 bg-navy-900/60" aria-labelledby="how-heading">
      <div className="container py-20">
        <h2 id="how-heading" className="section-title">
          From a ticker to a clear picture in under a minute
        </h2>
        <ol className="relative mt-12 grid gap-10 md:grid-cols-3">
          <span aria-hidden="true" className="absolute left-5 right-5 top-5 hidden h-px bg-gradient-to-r from-sea/60 via-navy-700 to-transparent md:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-sea/50 bg-navy-950 font-display font-semibold text-sea-light">{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-1.5 max-w-xs text-ink-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Learn ───────────────────────── */

function Learn() {
  return (
    <section className="container py-20" aria-labelledby="learn-heading">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="learn-heading" className="section-title">
            Learn the ideas behind the numbers
          </h2>
          <p className="section-lead">Short, practical guides that start from zero and build up to the same metrics you see in the reports.</p>
          <ButtonLink href="/learn" variant="secondary" className="mt-8 rounded-full">
            Browse all guides
          </ButtonLink>
        </div>
        <ul className="divide-y divide-navy-700/60 border-y border-navy-700/60">
          {learnTopics.map((t) => (
            <li key={t.slug}>
              <Link href={`/learn/${t.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-5">
                <TopicArt slug={t.slug} className="h-14 w-20" />
                <span>
                  <span className="block font-display text-lg font-semibold text-white transition-colors group-hover:text-sea-light">{t.title}</span>
                  <span className="mt-0.5 line-clamp-1 text-sm text-ink-muted">{t.description}</span>
                </span>
                <ArrowRightIcon className="h-5 w-5 text-ink-subtle transition-transform group-hover:translate-x-1 group-hover:text-sea-light" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── Classes ───────────────────────── */

const benefits = [
  'Learn face to face, with an instructor to answer questions as they come up',
  'Practise on live market charts in every class',
  'Fundamentals, technicals and risk management in one structured course',
];

function Classes() {
  return (
    <section className="container pb-20" aria-labelledby="classes-heading">
      <div className="grid overflow-hidden rounded-[2rem] border border-navy-700/70 bg-navy lg:grid-cols-2">
        <Image
          src="/images/classroom.svg"
          alt="Illustration of an instructor explaining a stock chart to a classroom of students"
          width={600}
          height={420}
          className="h-full w-full object-cover"
        />
        <div className="p-8 sm:p-12">
          <h2 id="classes-heading" className="section-title">
            Prefer learning in a classroom?
          </h2>
          <p className="section-lead">Our offline course takes you from the basics to analysing stocks on your own, with guidance at every step.</p>
          <ul className="mt-6 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 text-ink-muted">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sea-light" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/offline-stock-market-classes" className="rounded-full">
              See the course
            </ButtonLink>
            <WhatsAppButton message="I am interested in your offline stock market classes." label="Ask on WhatsApp" className="rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

const faqs = [
  {
    q: 'Do you give stock tips or buy/sell calls?',
    a: 'No. We never tell you what to buy or sell, and we don’t run tip groups. Our tools and classes teach you how to read a company and its risks so you can make your own decisions.',
  },
  {
    q: 'Is the stock analysis really free?',
    a: 'Yes. Every analysis summary and chart is free with no sign-up. To download the full PDF research report, we ask for your name, mobile number and email.',
  },
  {
    q: 'Which stocks can I analyse?',
    a: 'Any company listed on the NSE or BSE, plus companies listed on the major US exchanges (NYSE and Nasdaq). Search by company name or ticker.',
  },
  {
    q: 'Where does the data come from, and how fresh is it?',
    a: 'Prices and financial statements come from Yahoo Finance. Indian prices are typically delayed by about 15 minutes; financial statements are the latest reported annual figures. Each report shows its source and when it was last updated.',
  },
  {
    q: 'How is the fundamental score calculated?',
    a: 'Eight checks across growth, profitability, financial health and valuation, each worth up to 12.5 points. The thresholds are listed in every PDF report, and checks without reliable data are left out rather than guessed.',
  },
  {
    q: 'I opened a demat account but never invested. Where do I begin?',
    a: 'Start with our step-by-step roadmap. It covers what to learn first, how to check a company and the common mistakes to avoid. It’s also available in Hindi.',
  },
  {
    q: 'Is this investment advice?',
    a: 'No. The tools and guides are for education. They explain what the numbers show, but they don’t know your goals or risk tolerance. Consult a SEBI-registered adviser before investing.',
  },
];

function Faq() {
  return (
    <section className="border-t border-navy-700/60 bg-navy-900/60" aria-labelledby="faq-heading">
      <div className="container grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 id="faq-heading" className="section-title">
          Questions people ask
        </h2>
        <div className="divide-y divide-navy-700/60 border-y border-navy-700/60">
          {faqs.map((f) => (
            <details key={f.q} className="faq group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold text-white marker:hidden">
                {f.q}
                <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-sea-light" />
                  <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-sea-light transition-transform duration-300 group-open:rotate-90" />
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

/* ───────────────────────── Final CTA ───────────────────────── */

function FinalCta() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="cta-heading">
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[900px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(31,178,122,.25),transparent)] blur-2xl" />
      <div className="container relative py-24 text-center">
        <h2 id="cta-heading" className="mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
          Curious about a company you own, or want to?
        </h2>
        <div className="mx-auto mt-10 max-w-2xl text-left">
          <StockSearch />
        </div>
        <p className="mt-8 text-sm text-ink-subtle">
          Questions?{' '}
          <Link href="/contact" className="text-sea-light underline-offset-4 hover:underline">
            Contact us
          </Link>{' '}
          or message us on WhatsApp.
        </p>
      </div>
    </section>
  );
}
