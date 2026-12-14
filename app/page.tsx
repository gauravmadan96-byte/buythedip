import Link from 'next/link';
import { ContactStrip, JourneyTimeline, ProgramModules, ProgramStats, TechToolSpotlight } from '@/components/academy/launch';
import { AcademyFaq, Admission, EnrolSection, MentorPortrait, MentorSection, SectionHead, Testimonials, Videos, btn } from '@/components/academy/sections';
import { AwardIcon, ShieldIcon, UserIcon } from '@/components/academy/icons';
import { HeroCandles } from '@/components/academy/HeroCandles';
import { HeroVideoButton } from '@/components/academy/HeroVideoButton';
import { TrustMarquee } from '@/components/academy/TrustMarquee';
import { ArrowRightIcon } from '@/components/Icons';
import { JsonLd } from '@/components/JsonLd';
import { TopicArt } from '@/components/TopicArt';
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
      <ProgramStats />
      <JourneyTimeline />
      <ProgramModules />
      <TechToolSpotlight />
      <MentorSection media="reel" />
      <Videos skipHero title="Hear it from a student" lead="A student on what changed in their approach to the market." />
      <Testimonials />
      <Admission />
      <Blog />
      <AcademyFaq />
      <EnrolSection />
      <section className="lux-bg -mt-px pb-24 sm:pb-28" aria-label="Contact the academy">
        <div className="container">
          <ContactStrip />
        </div>
      </section>
    </>
  );
}

/* ───────── Hero ───────── */

const chips = [
  { icon: AwardIcon, title: 'NISM Series XV', sub: 'Research Analyst certified', pos: 'left-0 top-10 sm:-left-10' },
  { icon: UserIcon, title: '1000+ trained', sub: 'Students mentored', pos: 'right-0 top-1/2 sm:-right-8' },
  { icon: ShieldIcon, title: 'No tips. No calls.', sub: 'Classroom live', pos: 'bottom-24 left-0 sm:-left-12' },
];

function Hero() {
  const tel = site.contact.phone.replace(/[^\d+]/g, '');
  return (
    <section className="lux-hero relative -mt-16 overflow-hidden pt-16">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <HeroCandles className="opacity-25" />
      <div className="container relative grid items-center gap-12 pb-16 pt-8 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pb-24">
        <div>
          <p className="animate-fade-in">
            <span className="text-gradient-gold hidden text-3xl font-extrabold tracking-tight sm:block">{site.name}</span>
            <span className="mt-1 block text-sm font-medium text-gold-light sm:text-ink-muted">Trading &amp; Investing Academy · Dhanbad</span>
          </p>
          <h1 className="mt-6 animate-page-in text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-white sm:text-[3.4rem] lg:text-[4rem]">
            Learn to trade with a <span className="text-gradient-gold">system</span>, not tips.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            A four-month trading &amp; investing programme with <strong className="font-semibold text-white">{mentor.name}</strong>: NISM Series XV
            certified, 10+ years of trading experience.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Our promise">
            {['No tips', 'No calls', 'Classroom live'].map((t) => (
              <li key={t} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold text-white">
                <span className={t === 'Classroom live' ? 'pulse-dot h-2 w-2 rounded-full bg-sea' : 'h-2 w-2 rounded-full bg-gold'} aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <a href="#enrol" className={btn.primary + ' h-14 px-7 text-base'}>
              Book Your Free Counselling Session
            </a>
            <HeroVideoButton />
          </div>
          {site.contact.phone && (
            <p className="mt-5 text-sm text-ink-muted">
              Or call us:{' '}
              <a href={`tel:${tel}`} className="font-semibold text-gold-light underline-offset-4 hover:underline">
                {site.contact.phone}
              </a>
            </p>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[420px]">
          <div aria-hidden="true" className="absolute inset-8 rounded-full bg-gold/25 blur-[90px]" />
          <MentorPortrait className="relative aspect-[4/5] w-full" priority />
          {chips.map((c, i) => (
            <div
              key={c.title}
              className={`float-slow absolute hidden items-center gap-3 rounded-2xl border border-white/15 bg-[#0D1826]/90 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,.8)] backdrop-blur-md sm:flex ${c.pos}`}
              style={{ animationDelay: `${i * 1.2}s` }}
            >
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

/* ───────── Blog: latest lessons ───────── */

function Blog() {
  const posts = learnTopics.filter((t) => t.published).slice(0, 3);
  return (
    <section className="lux-bg" aria-labelledby="blog-heading">
      <div className="container py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="blog-heading" title="Learn for free" lead="Plain-language lessons from our classroom." />
          <Link href="/learn" className={btn.glass}>
            All articles <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div data-reveal-stagger className="m-carousel mt-12 grid gap-4 md:grid-cols-3">
          {posts.map((t) => (
            <Link key={t.slug} href={`/learn/${t.slug}`} className="glass glass-hover spotlight group flex flex-col overflow-hidden rounded-block">
              <TopicArt slug={t.slug} className="aspect-[16/9] w-full rounded-none border-0" />
              <span className="flex flex-1 flex-col p-5">
                <span className="text-lg font-bold leading-snug text-white group-hover:text-gold-light">{t.title}</span>
                <span className="mt-2 line-clamp-2 text-sm text-ink-muted">{t.description}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-light">
                  Read <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
