import Link from 'next/link';
import {
  AcademyFaq,
  Admission,
  Comparison,
  Highlights,
  Personas,
  QuickCallback,
  CentreGallery,
  Credentials,
  EnrolSection,
  Journey,
  MentorPortrait,
  MentorSection,
  Philosophy,
  ProgramSection,
  SectionHead,
  Testimonials,
  Videos,
} from '@/components/academy/sections';
import { BrochureDownload } from '@/components/academy/BrochureDownload';
import { ArrowRightIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { StockSearch } from '@/components/StockSearch';
import { TopicArt } from '@/components/TopicArt';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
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

/* ───────── Hero ───────── */

function Hero() {
  return (
    <section className="relative isolate -mt-16 overflow-hidden bg-navy-950 pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(214,168,79,.14),transparent)] blur-2xl" />
      <div className="container relative grid items-center gap-12 pb-20 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-sm text-gold-light">
            <span className="h-1.5 w-1.5 rounded-full bg-sea" aria-hidden="true" />
            Trading &amp; investing academy in India
          </p>
          <h1 className="mt-6 font-display text-[2.7rem] font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.1rem]">
            Become an independent, disciplined trader.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
            A structured, practical mentorship program led by <strong className="font-semibold text-white">{mentor.name}</strong>, a NISM-certified
            mentor with 10+ years of trading experience who has trained thousands of students.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#enrol" className="inline-flex h-12 items-center justify-center rounded-full bg-sea px-7 font-semibold text-navy-950 transition-colors hover:bg-sea-dark">
              Book a free demo class
            </a>
            <BrochureDownload variant="outline" />
          </div>
          <div className="mt-12 max-w-lg border-t border-navy-700 pt-8">
            <Credentials />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[440px]">
          <MentorPortrait className="relative aspect-[4/5] w-full shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]" priority />
          <div className="absolute -left-4 top-8 hidden rounded-2xl border border-navy-700 bg-navy/95 px-4 py-3 shadow-xl backdrop-blur sm:block lg:-left-10">
            <p className="text-xs text-ink-subtle">Our rule</p>
            <p className="font-semibold text-white">No tips. Ever.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Free tools (supporting feature) ───────── */

function FreeTools() {
  return (
    <section className="bg-navy-950" aria-labelledby="tools-heading">
      <div className="container py-20 sm:py-24">
        <div className="grid items-center gap-10 rounded-[2rem] border border-navy-700 bg-navy p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold text-sea-light">Free for everyone</p>
            <SectionHead
              id="tools-heading"
              className="mt-2"
              title="Practise with our free stock analysis tools"
              lead="The same fundamental and technical checks we teach in class, applied to any NSE, BSE or US stock. Students use them for homework; anyone can try them."
            />
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/fundamental-analysis" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-sea-light">
                Fundamental analysis <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/technical-analysis" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-sea-light">
                Technical analysis <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/position-size-calculator" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-sea-light">
                Position size calculator <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div>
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
    <section className="bg-soft text-navy" aria-labelledby="blog-heading">
      <div className="container py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="blog-heading" tone="light" title="From the blog" lead="Plain-language lessons from our classroom, free to read." />
          <Link href="/learn" className="inline-flex items-center gap-1.5 font-semibold text-sea-deep hover:underline">
            All articles <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((t) => (
            <Link key={t.slug} href={`/learn/${t.slug}`} className="group overflow-hidden rounded-3xl bg-white transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(16,28,44,.45)]">
              <TopicArt slug={t.slug} className="aspect-[16/9] w-full rounded-none border-0" />
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold leading-snug group-hover:text-sea-deep">{t.title}</h3>
                <p className="mt-2 line-clamp-2 text-[15px] text-navy/65">{t.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3 rounded-3xl bg-navy p-6 text-center sm:justify-between sm:text-left">
          <p className="font-display text-xl font-semibold text-white">Reading is a start. Practising with a mentor is faster.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#enrol" className="inline-flex h-11 items-center rounded-full bg-sea px-6 text-sm font-semibold text-navy-950 hover:bg-sea-dark">
              Book a free demo
            </a>
            <WhatsAppButton message="Hi, I want to know about the Buy The Dip trading course and the next batch." label="WhatsApp us" className="rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
