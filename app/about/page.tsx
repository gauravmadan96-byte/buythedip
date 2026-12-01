import { CentreGallery, Credentials, EnrolSection, MentorPortrait, Philosophy, Videos } from '@/components/academy/sections';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
import { mentor } from '@/lib/content/academy';
import { staticPages } from '@/lib/content/pages';
import { breadcrumbSchema, personSchema, webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.about;
export const metadata = buildMetadata({ ...page, index: page.indexable });

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: page.path },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ name: page.title, description: page.description, path: page.path, crumbs }), breadcrumbSchema(crumbs), personSchema()]} />
      <section className="bg-hero relative -mt-16 overflow-hidden pt-16">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <div className="container relative grid items-center gap-12 py-14 lg:grid-cols-[1.2fr_1fr] lg:py-20">
          <div>
            <Breadcrumbs items={crumbs} />
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl">
              Meet {mentor.name}
            </h1>
            <p className="mt-3 text-lg text-gold">NISM-certified mentor · Founder, Buy The Dip Academy</p>
            <div className="mt-8 space-y-4 text-lg leading-relaxed text-ink-muted">
              {mentor.bio.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              <p>
                The academy exists for one reason: to help students become independent, disciplined traders who can work towards consistent
                results with their own process, not someone else’s tips.
              </p>
            </div>
            <div className="mt-10 max-w-lg">
              <Credentials />
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#enrol" className="inline-flex h-12 items-center rounded-xl bg-sea px-7 font-semibold text-navy hover:bg-sea-dark">
                Book a free demo class
              </a>
              <WhatsAppButton message="Hi, I would like to learn trading with Ritesh sir." label="WhatsApp us" className="h-12 rounded-xl px-6" />
            </div>
          </div>
          <MentorPortrait className="mx-auto aspect-[4/5] w-full max-w-md" priority />
        </div>
      </section>
      <Philosophy />
      <CentreGallery />
      <Videos />
      <EnrolSection />
    </>
  );
}
