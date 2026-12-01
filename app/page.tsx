import Link from 'next/link';
import {
  AcademyFaq,
  Admission,
  Comparison,
  Highlights,
  Personas,
  QuickCallback,
  CentreGallery,
  EnrolSection,
  Journey,
  MentorPortrait,
  MentorSection,
  Philosophy,
  ProgramSection,
  SectionHead,
  btn,
  Testimonials,
  Videos,
} from '@/components/academy/sections';
import { BrochureDownload } from '@/components/academy/BrochureDownload';
import { ArrowRightIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { StockSearch } from '@/components/StockSearch';
import { TopicArt } from '@/components/TopicArt';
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
      <Highlights />
      <QuickCallback />
      <ProgramSection />
      <Personas />
      <MentorSection />
      <Journey />
      <Comparison />
      <Testimonials />
      <Videos />
      <CentreGallery />
      <Philosophy />
      <Admission />
      <FreeTools />
      <Blog />
      <AcademyFaq />
      <EnrolSection />
    </>
  );
}

/* ───────── Hero: the brand template as a swatch board ───────── */

function Hero() {
  return (
    <section className="-mt-16 bg-navy pt-16">
      <div className="container grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-lg bg-navy-850 px-3 py-1.5 text-sm text-ink-muted">
            <span className="flex gap-0.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-[3px] bg-down" />
              <span className="h-2 w-2 rounded-[3px] bg-sea" />
            </span>
            Trading &amp; investing academy in India
          </p>
          <h1 className="mt-6 text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.25rem]">
            Become an independent, disciplined trader.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
            A structured, practical mentorship program led by <strong className="font-semibold text-white">{mentor.name}</strong>, NISM-certified
            mentor with 10+ years of trading experience.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#enrol" className={btn.primary + ' px-7'}>
              Book a free demo class
            </a>
            <BrochureDownload variant="outline" className="rounded-xl" />
          </div>
          <p className="mt-6 text-sm text-ink-subtle">No tips. No calls. Just a process you can follow on your own.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1.25fr_1fr]">
          <MentorPortrait className="col-span-2 aspect-[4/3] sm:col-span-1 sm:row-span-3 sm:aspect-auto sm:min-h-[460px]" priority />
          {mentor.credentials.map((c, i) => (
            <div
              key={c.label}
              className={cn(
                'flex flex-col justify-between rounded-block p-5',
                ['bg-sea text-navy', 'bg-gold text-navy', 'bg-soft text-navy'][i % 3],
                i === 2 && 'col-span-2 sm:col-span-1',
              )}
            >
              <span className="text-sm font-medium opacity-75">{c.label}</span>
              <span className="mt-6 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">{c.value}</span>
            </div>
          ))}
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
