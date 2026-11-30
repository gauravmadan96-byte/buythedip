import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { PopularStocks } from '@/components/stock/RelatedStocks';
import { StockSearch } from '@/components/StockSearch';
import { TopicArt } from '@/components/TopicArt';
import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
import {
  ArrowRightIcon,
  BarChartIcon,
  BookIcon,
  CandleIcon,
  CheckIcon,
  UsersIcon,
} from '@/components/Icons';
import { learnTopics } from '@/lib/content/learn';
import { staticPages } from '@/lib/content/pages';
import { webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

const page = staticPages.home;

export const metadata = buildMetadata({
  title: `${site.name}: ${page.title}`,
  absoluteTitle: true,
  description: page.description,
  path: page.path,
  index: page.indexable,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: page.title, description: page.description, path: '/' })} />
      <Hero />
      <ToolCards />
      <Popular />
      <HowItWorks />
      <LearnIntro />
      <Guides />
      <OfflineIntro />
      <ContactCta />
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-700/60 bg-navy">
      {/* subtle chart-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(26,58,112,.55)_1px,transparent_1px),linear-gradient(90deg,rgba(26,58,112,.55)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_75%)]"
      />
      <div className="container relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-sea-light">Free stock analysis &amp; education</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Understand the Stock Market. <span className="text-sea-light">Analyse Better.</span> Learn Smarter.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Search any listed company and get a free fundamental or technical analysis, with every number explained in plain
            language, so you understand what you’re looking at, not just the score.
          </p>
          <div className="mt-8 max-w-2xl">
            <StockSearch />
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
            {['Free summary, no sign-up', 'Real market data only, source shown', 'Beginner-friendly explanations'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-sea-light" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-sea/10 blur-3xl" />
          <Image
            src="/images/hero-dashboard.svg"
            alt="Example stock analysis report showing a fundamental score of 78 out of 100, a candlestick chart recovering from a dip, and key metrics (illustrative data)"
            width={640}
            height={540}
            priority
            className="relative h-auto w-full drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── Feature cards ───────────────────── */

const tools = [
  {
    href: '/fundamental-analysis',
    icon: BarChartIcon,
    image: '/images/fundamental-preview.svg',
    alt: 'Revenue and net profit growth chart with ROE, net margin and debt-to-equity bars (illustrative)',
    title: 'Fundamental Stock Analysis',
    body: 'Check the health of the business behind the share price.',
    points: ['Revenue & profit growth', 'P/E, P/B, ROE, ROCE', 'Debt-to-equity & cash flow', 'Fundamental score out of 100'],
    cta: 'Run fundamental analysis',
  },
  {
    href: '/technical-analysis',
    icon: CandleIcon,
    image: '/images/technical-preview.svg',
    alt: 'Candlestick chart with moving averages and an RSI indicator panel (illustrative)',
    title: 'Technical Stock Analysis',
    body: 'Read price trends and momentum on an interactive chart.',
    points: ['Candlestick chart: daily, weekly, monthly', 'RSI, MACD, SMA/EMA, Bollinger Bands', 'Volume analysis', 'Support & resistance levels'],
    cta: 'Open technical analysis',
  },
];

function ToolCards() {
  return (
    <section className="container py-16 sm:py-20" aria-labelledby="tools-heading">
      <h2 id="tools-heading" className="section-title">
        Two free tools to analyse any stock
      </h2>
      <p className="section-lead">Start with the business, then study the chart. Each tool explains what every metric means and why it matters.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {tools.map(({ href, icon: Icon, image, alt, title, body, points, cta }) => (
          <Link key={href} href={href} className="card-link group flex flex-col overflow-hidden p-0">
            <div className="border-b border-navy-700/70">
              <Image src={image} alt={alt} width={560} height={300} className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]" />
            </div>
            <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sea/15 text-sea-light">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-white">{title}</h3>
            </div>
            <p className="mt-2 text-ink-muted">{body}</p>
            <ul className="mt-5 space-y-2">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-ink-muted">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-light" />
                  {p}
                </li>
              ))}
            </ul>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-sea-light">
              {cta}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────── Popular stocks ───────────────────── */

function Popular() {
  return (
    <section className="container pb-16 sm:pb-20" aria-labelledby="popular-heading">
      <h2 id="popular-heading" className="section-title">
        Popular stock analyses
      </h2>
      <p className="section-lead">Jump straight into a free report for some of the most-followed companies in India and the US.</p>
      <div className="mt-8">
        <PopularStocks basePath="/fundamental-analysis" />
      </div>
    </section>
  );
}

/* ───────────────────── How it works ───────────────────── */

const steps = [
  { title: 'Search a stock', body: 'Type a company name or ticker and pick the right match.' },
  { title: 'Read the free summary', body: 'Key metrics, a score and plain-language explanations, no account needed.' },
  { title: 'Download the full report', body: 'Get the complete research report as a PDF to read later or share.' },
];

function HowItWorks() {
  return (
    <section className="border-y border-navy-700/60 bg-navy-900" aria-labelledby="how-heading">
      <div className="container py-16">
        <h2 id="how-heading" className="section-title">
          How it works
        </h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sea/40 text-sm font-bold text-sea-light">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-white">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────── Education intro ─────────────────── */

const paths = [
  { slug: 'stock-market-basics', label: 'Start here', title: 'Stock market basics', body: 'Shares, exchanges, orders and how prices move.' },
  { slug: 'fundamental-analysis', label: 'For investors', title: 'Fundamental analysis', body: 'Read financial statements and value a business.' },
  { slug: 'technical-analysis', label: 'For traders', title: 'Technical analysis', body: 'Charts, trends, indicators and key price levels.' },
];

function LearnIntro() {
  return (
    <section className="container py-16 sm:py-20" aria-labelledby="learn-heading">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <div>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-sea/15 text-sea-light">
            <BookIcon className="h-6 w-6" />
          </span>
          <h2 id="learn-heading" className="section-title mt-5">
            Learn the stock market, step by step
          </h2>
          <p className="section-lead">
            Tools are more useful when you understand them. Our free guides start from zero and build up to the same
            metrics and indicators you’ll see in the analysis reports.
          </p>
          <ButtonLink href="/learn" variant="secondary" className="mt-6">
            Browse all guides
          </ButtonLink>
        </div>

        <div className="grid gap-4">
          {paths.map((p) => (
            <Link key={p.slug} href={`/learn/${p.slug}`} className="card-link flex items-center gap-5 p-4">
              <TopicArt slug={p.slug} className="h-20 w-28 shrink-0" />
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-sea-light">{p.label}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{p.body}</p>
              </div>
              <ArrowRightIcon className="h-5 w-5 shrink-0 text-ink-subtle" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Guides ─────────────────────── */

function Guides() {
  const featured = learnTopics.filter((t) => !paths.some((p) => p.slug === t.slug));
  return (
    <section className="border-y border-navy-700/60 bg-navy-900" aria-labelledby="guides-heading">
      <div className="container py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="guides-heading" className="section-title">
              Popular guides
            </h2>
            <p className="section-lead">Practical reading on charts, risk and the habits of successful investors.</p>
          </div>
          <Link href="/learn" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sea-light hover:underline">
            View all guides <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((t) => (
            <article key={t.slug} className="card-link relative flex flex-col p-4">
              <TopicArt slug={t.slug} className="aspect-[24/17]" />
              <h3 className="mt-4 px-1 text-lg font-semibold leading-snug text-white">
                <Link href={`/learn/${t.slug}`} className="after:absolute after:inset-0">
                  {t.title}
                </Link>
              </h3>
              <p className="mt-2 flex-1 px-1 text-sm leading-relaxed text-ink-muted">{t.description}</p>
              <span className="mt-4 px-1 text-sm font-semibold text-sea-light">Read guide →</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── Offline classes ─────────────────── */

const benefits = [
  'Learn face to face with an instructor and ask questions as they come up',
  'Practise on live market charts during class',
  'Cover fundamentals, technicals and risk management in one structured course',
  'Study alongside other learners at the same stage',
];

function OfflineIntro() {
  return (
    <section className="container py-16 sm:py-20" aria-labelledby="offline-heading">
      <div className="grid gap-10 overflow-hidden rounded-2xl border border-navy-700/70 bg-navy p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
        <Image
          src="/images/classroom.svg"
          alt="Illustration of an instructor explaining a stock chart to a classroom of students"
          width={600}
          height={420}
          className="h-auto w-full rounded-xl"
        />
        <div>
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-sea/15 text-sea-light">
            <UsersIcon className="h-6 w-6" />
          </span>
          <h2 id="offline-heading" className="section-title mt-5">
            Prefer learning in a classroom?
          </h2>
          <p className="section-lead">
            Our offline stock market classes take you from the basics to analysing stocks on your own, with guidance at
            every step.
          </p>
          <ul className="mt-6 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-ink-muted">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sea-light" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/offline-stock-market-classes">Explore offline classes</ButtonLink>
            <WhatsAppButton message="I am interested in your offline stock market classes." label="Ask on WhatsApp" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── Contact CTA ───────────────────── */

function ContactCta() {
  return (
    <section className="border-t border-navy-700/60 bg-navy-900" aria-labelledby="contact-heading">
      <div className="container flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div>
          <h2 id="contact-heading" className="text-2xl font-bold text-white">
            Have a question?
          </h2>
          <p className="mt-2 text-ink-muted">Ask about the tools, the guides or our offline classes on WhatsApp or through the contact form.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton message="Hi, I have a question about learning the stock market." />
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
