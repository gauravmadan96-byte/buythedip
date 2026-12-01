import Link from 'next/link';
import {
  AcademyFaq,
  Admission,
  Comparison,
  Highlights,
  KeyFacts,
  CentreGallery,
  EnrolSection,
  Journey,
  MentorSection,
  ProgramSection,
  SectionHead,
  btn,
  Testimonials,
  Videos,
} from '@/components/academy/sections';
import { BrochureDownload } from '@/components/academy/BrochureDownload';
import { ArrowRightIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { TopicArt } from '@/components/TopicArt';
import { LeadForm } from '@/components/leads/LeadForm';
import { StockSearch } from '@/components/StockSearch';
import { academyFaqs, mentor, programs } from '@/lib/content/academy';
import { learnTopics } from '@/lib/content/learn';
import { staticPages } from '@/lib/content/pages';
import { courseSchema, faqSchema, personSchema, webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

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
      <KeyFacts />
      <Highlights />
      <ProgramSection />
      <Journey />
      <MentorSection />
      <Testimonials />
      <Admission />
      <Comparison />
      <Videos />
      <CentreGallery />
      <FreeTools />
      <Blog />
      <AcademyFaq />
      <EnrolSection />
    </>
  );
}

/* ───────── Hero ───────── */

function Hero() {
  return (
    <section className="-mt-16 bg-navy pt-16">
      <div className="container grid items-center gap-12 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-24">
        <div>
          <p className="text-sm font-semibold text-gold">Buy The Dip · Trading &amp; Investing Academy</p>
          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-[4rem]">
            Learn to trade with a system, not tips.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            A structured, practical mentorship program that helps you become an independent, disciplined trader, under the guidance of{' '}
            <strong className="font-semibold text-white">{mentor.name}</strong>.
          </p>
          <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-navy-700 border-y border-navy-700 py-5">
            {mentor.credentials.map((c, i) => (
              <div key={c.label} className={cn('flex flex-col', i > 0 && 'pl-5')}>
                <dt className="order-2 mt-1 text-xs leading-snug text-ink-muted sm:text-sm">{c.label}</dt>
                <dd className="order-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">{c.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <BrochureDownload variant="outline" className="rounded-xl" />
            <a href="#curriculum" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
              View curriculum
            </a>
          </div>
        </div>

        <div id="demo" className="scroll-mt-24 rounded-block bg-white p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,.5)] sm:p-8">
          <p className="text-xl font-bold tracking-tight text-navy">Book a free demo class</p>
          <p className="mt-1 text-sm text-navy/60">Meet Ritesh sir and see a class before you decide.</p>
          <div className="mt-6 rounded-2xl bg-navy p-5">
            <LeadForm form="enquiry" compact defaultInterest="Free Demo Class" submitLabel="Book my free demo" />
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-navy/55">
            <span className="h-1.5 w-1.5 rounded-full bg-sea" aria-hidden="true" />
            No payment needed. We call back within one working day.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────── Free tools (supporting feature) ───────── */

function FreeTools() {
  return (
    <section className="bg-white" aria-labelledby="tools-heading">
      <div className="container py-20 sm:py-24">
        <div className="grid items-center gap-10 rounded-block bg-navy p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="inline-flex rounded-lg bg-sea px-2.5 py-1 text-xs font-bold text-navy">Free for everyone</span>
            <SectionHead
              id="tools-heading"
              tone="dark"
              className="mt-4"
              title="Practise with our free tools"
              lead="The same checks we teach in class: fundamental and technical analysis for any NSE, BSE or US stock, plus a position size calculator."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                ['Fundamental analysis', '/fundamental-analysis'],
                ['Technical analysis', '/technical-analysis'],
                ['Position size calculator', '/position-size-calculator'],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-navy-850 px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-800">
                  {label} <ArrowRightIcon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-block bg-navy-850 p-5 sm:p-6">
            <StockSearch />
            <p className="mt-3 text-xs text-ink-subtle">Educational analysis only. Not a recommendation to buy or sell.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
/* ───────── Blog ───────── */

function Blog() {
  const posts = learnTopics.filter((t) => t.published).slice(0, 3);
  return (
    <section className="bg-soft" aria-labelledby="blog-heading">
      <div className="container py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="blog-heading" title="From the blog" lead="Plain-language lessons from our classroom, free to read." />
          <Link href="/learn" className={btn.ghostLight}>
            All articles <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {posts.map((t) => (
            <Link key={t.slug} href={`/learn/${t.slug}`} className="group flex flex-col rounded-block border border-line bg-white p-3 transition-colors hover:border-navy/25">
              <TopicArt slug={t.slug} className="aspect-[16/9] w-full rounded-2xl border-0" />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-xl font-bold leading-snug tracking-tight text-navy">{t.title}</h3>
                <p className="mt-2 line-clamp-2 flex-1 text-[15px] text-navy/60">{t.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sea-deep">
                  Read article <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
