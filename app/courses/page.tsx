import { BrochureDownload } from '@/components/academy/BrochureDownload';
import { AcademyFaq, Admission, Comparison, EnrolSection, Highlights, Journey, MentorSection, ProgramFacts, Testimonials } from '@/components/academy/sections';
import { CheckIcon } from '@/components/Icons';
import { JourneyTimeline } from '@/components/academy/launch';
import { JsonLd } from '@/components/JsonLd';
import { PageShell } from '@/components/PageShell';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
import { academyFaqs, programs } from '@/lib/content/academy';
import { staticPages } from '@/lib/content/pages';
import { courseSchema, faqSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.courses;
export const metadata = buildMetadata({ ...page, index: page.indexable });

export default function CoursesPage() {
  const program = programs.find((p) => p.flagship) ?? programs[0];
  return (
    <>
      <JsonLd data={[courseSchema({ name: program.name, description: page.description, path: page.path }), faqSchema(academyFaqs)]} />
      <PageShell
        title={program.name}
        description={page.description}
        path={page.path}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Courses', path: page.path },
        ]}
        intro={
          <>
            <p>{program.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#enrol" className="btn-gold inline-flex h-12 items-center justify-center rounded-xl px-7 text-base font-semibold">
                Book Your Free Counselling Session
              </a>
              <BrochureDownload variant="outline" className="rounded-xl" />
            </div>
          </>
        }
      />

      <section className="lux-bg" aria-labelledby="overview-heading">
        <div className="container grid gap-12 py-20 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="overview-heading" className="text-gradient-light text-3xl font-bold tracking-[-0.03em] sm:text-[2.75rem]">
              Who this program is for
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">{program.forWho}</p>
            <h3 className="mt-10 text-xl font-semibold text-white">By the end, you will be able to:</h3>
            <ul className="mt-5 space-y-3">
              {program.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-ink-muted">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sea" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start glass-strong rounded-block p-7 lg:sticky lg:top-24">
            <p className="text-lg font-semibold text-white">Program details</p>
            <div className="mt-2">
              <ProgramFacts program={program} />
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <a href="#enrol" className="btn-gold inline-flex h-12 items-center justify-center rounded-xl font-semibold">
                Book Your Free Counselling Session
              </a>
              <WhatsAppButton message="Hi, I want to book a free counselling session and know the next batch date." label="Ask on WhatsApp" className="h-12 rounded-xl" />
            </div>
          </aside>
        </div>
      </section>

      <JourneyTimeline />
      <Highlights />
      <Journey title="Full curriculum" />
      <Comparison />
      <MentorSection />
      <Admission />
      <Testimonials />
      <AcademyFaq />
      <EnrolSection />
    </>
  );
}
