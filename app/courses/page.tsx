import { BrochureDownload } from '@/components/academy/BrochureDownload';
import { AcademyFaq, Admission, Comparison, EnrolSection, Highlights, Journey, MentorSection, Personas, ProgramFacts, Testimonials, WhyUs } from '@/components/academy/sections';
import { CheckIcon } from '@/components/Icons';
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
              <a href="#enrol" className="inline-flex h-12 items-center justify-center rounded-full bg-sea px-7 text-base font-semibold text-navy-950 hover:bg-sea-dark">
                Book a free demo class
              </a>
              <BrochureDownload variant="outline" />
            </div>
          </>
        }
      />

      <section className="bg-soft text-navy" aria-labelledby="overview-heading">
        <div className="container grid gap-12 py-20 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="overview-heading" className="font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Who this program is for
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-navy/75">{program.forWho}</p>
            <h3 className="mt-10 font-display text-xl font-semibold">By the end, you will be able to:</h3>
            <ul className="mt-5 space-y-3">
              {program.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-navy/80">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-sea-deep" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start rounded-3xl bg-white p-7 shadow-[0_24px_60px_-34px_rgba(16,28,44,.4)] lg:sticky lg:top-24">
            <p className="font-display text-lg font-semibold">Program details</p>
            <div className="mt-2">
              <ProgramFacts program={program} />
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <a href="#enrol" className="inline-flex h-12 items-center justify-center rounded-full bg-sea font-semibold text-navy-950 hover:bg-sea-dark">
                Book a free demo class
              </a>
              <WhatsAppButton message="Hi, please share the fees and next batch date for the mentorship program." label="Ask fees on WhatsApp" className="h-12 rounded-full" />
            </div>
          </aside>
        </div>
      </section>

      <Highlights />
      <Personas />
      <Journey title="Full curriculum" />
      <Comparison />
      <WhyUs />
      <MentorSection />
      <Admission />
      <Testimonials />
      <AcademyFaq />
      <EnrolSection />
    </>
  );
}
