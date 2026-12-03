import Link from 'next/link';
import {
  AcademyFaq,
  Admission,
  Comparison,
  EnrolSection,
  Highlights,
  Journey,
  KeyFacts,
  MentorPortrait,
  MentorSection,
  ProgramOverview,
  SectionHead,
  Testimonials,
  Videos,
  btn,
} from '@/components/academy/sections';
import { AwardIcon, ShieldIcon, UserIcon } from '@/components/academy/icons';
import { HeroCandles } from '@/components/academy/HeroCandles';
import { HeroVideoButton } from '@/components/academy/HeroVideoButton';
import { TrustMarquee } from '@/components/academy/TrustMarquee';
import { CountUp } from '@/components/ux/CountUp';
import { ArrowRightIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { TopicArt } from '@/components/TopicArt';
import { StockSearch } from '@/components/StockSearch';
import { academyFaqs, mentor, programs } from '@/lib/content/academy';
import { learnTopics } from '@/lib/content/learn';
import { staticPages } from '@/lib/content/pages';
import { courseSchema, faqSchema, personSchema, webPageSchema } from '@/lib/schema';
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
  const program = programs.find((p) => p.flagship) ?? programs[0];
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: page.title, description: page.description, path: '/' }),
          personSchema(),
          courseSchema({ name: program.name, description: program.tagline, path: '/courses' }),
          faqSchema(academyFaqs),
        ]}
      />
      <Hero />
      <TrustMarquee />
      <KeyFacts />
      <Highlights />
      <ProgramOverview />
      <Journey />
      <MentorSection media="reel" />
      <Videos skipHero title="Hear it from a student" lead="A student on what changed in their approach to the market." />
      <Testimonials />
      <Comparison />
      <Admission />
      <Resources />
      <AcademyFaq />
      <EnrolSection />
    </>
  );
}

/* ───────── Hero: portrait-led, premium ───────── */

const chips = [
  { icon: AwardIcon, title: 'NISM-certified', sub: 'Certified mentor', pos: 'left-0 top-10 sm:-left-10' },
  { icon: UserIcon, title: '1000s trained', sub: 'Students mentored', pos: 'right-0 top-1/2 sm:-right-8' },
  { icon: ShieldIcon, title: 'No tips. Ever.', sub: 'Process over predictions', pos: 'bottom-24 left-0 sm:-left-12' },
];

function Hero() {
  return (
    <section className="lux-hero relative -mt-16 overflow-hidden pt-16">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <HeroCandles className="opacity-25" />
      <div className="container relative grid items-center gap-14 pb-20 pt-10 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
        <div>
          <p className="glass inline-flex animate-fade-in items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium text-gold-light">
            <span className="pulse-dot h-2 w-2 rounded-full bg-sea" aria-hidden="true" />
            <span className="sm:hidden">Batches enrolling now</span>
            <span className="hidden sm:inline">Trading &amp; Investing Academy · Batches enrolling now</span>
          </p>
          <h1 className="mt-7 animate-page-in text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-[3.6rem] lg:text-[4.4rem]">
            Learn to trade with a <span className="text-gradient-gold">system</span>, not tips.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            A structured, practical mentorship program that helps you become an independent, disciplined trader, under the guidance of{' '}
            <strong className="font-semibold text-white">{mentor.name}</strong>, NISM-certified mentor with 10+ years in the markets.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#enrol" className={btn.primary + ' h-14 px-8 text-base'}>
              Apply now: free demo class
            </a>
            <HeroVideoButton />
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-3">
            {mentor.credentials.map((c) => (
              <div key={c.label} className="glass flex flex-col rounded-2xl p-3 sm:p-4">
                <dt className="order-2 mt-1 text-xs leading-snug text-ink-muted">{c.label}</dt>
                <dd className="text-gradient-gold order-1 whitespace-nowrap text-xl font-extrabold tracking-tight sm:text-3xl">
                  <CountUp value={c.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[440px]">
          <div aria-hidden="true" className="absolute inset-8 rounded-full bg-gold/25 blur-[90px]" />
          <MentorPortrait className="relative aspect-[4/5] w-full" priority />
          {chips.map((c, i) => (
            <div key={c.title} className={`float-slow absolute hidden items-center gap-3 rounded-2xl border border-white/15 bg-[#0D1826]/90 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,.8)] backdrop-blur-md sm:flex ${c.pos}`} style={{ animationDelay: `${i * 1.2}s` }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#F3D894,#D6A84F)] text-navy">
                <c.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-white">{c.title}</span>
                <span className="block text-xs text-ink-muted">{c.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Free resources: tools + latest articles ───────── */

function Resources() {
  const posts = learnTopics.filter((t) => t.published).slice(0, 3);
  return (
    <section className="lux-bg" aria-labelledby="resources-heading">
      <div className="container py-20 sm:py-28">
        <SectionHead id="resources-heading" title="Free resources" lead="Practise with the same tools we use in class, and read plain-language lessons from our classroom." />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <div data-reveal className="glass-strong spotlight rounded-block p-6 sm:p-8">
            <p className="text-lg font-bold text-white">Analyse any stock for free</p>
            <p className="mt-1 text-sm text-ink-muted">Fundamental and technical analysis for NSE, BSE and US stocks.</p>
            <div className="mt-5">
              <StockSearch />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                ['Fundamental analysis', '/fundamental-analysis'],
                ['Technical analysis', '/technical-analysis'],
                ['Position size calculator', '/position-size-calculator'],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="btn-glass inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold">
                  {label} <ArrowRightIcon className="h-4 w-4" />
                </Link>
              ))}
            </div>
            <p className="mt-4 text-xs text-ink-subtle">Educational analysis only. Not a recommendation to buy or sell.</p>
          </div>
          <div data-reveal-stagger className="flex flex-col gap-3">
            {posts.map((t) => (
              <Link key={t.slug} href={`/learn/${t.slug}`} className="glass glass-hover spotlight group flex items-center gap-4 rounded-2xl p-4">
                <TopicArt slug={t.slug} className="h-20 w-28 shrink-0 rounded-xl border-0" />
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug text-white group-hover:text-gold-light">{t.title}</span>
                  <span className="mt-1 line-clamp-2 text-sm text-ink-muted">{t.description}</span>
                </span>
              </Link>
            ))}
            <Link href="/learn" className="mt-1 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-gold-light hover:text-gold">
              All articles <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
