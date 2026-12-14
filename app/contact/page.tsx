import { LeadForm } from '@/components/leads/LeadForm';
import { MailIcon } from '@/components/Icons';
import { PageShell } from '@/components/PageShell';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
import { staticPages } from '@/lib/content/pages';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

const page = staticPages.contact;
export const metadata = buildMetadata({ ...page, index: page.indexable });

export default function ContactPage() {
  const { email, phone, address } = site.contact;
  return (
    <PageShell
      title="Contact Us"
      description={page.description}
      path={page.path}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Contact', path: page.path },
      ]}
      intro="Questions about the programme, batch timings or a free counselling session? Call us, message us on WhatsApp or send the form below."
    >
      <div className="container grid gap-10 py-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-white">Fastest response: WhatsApp</h2>
            <p className="mt-2 text-sm text-ink-muted">Chat with our team about the programme, batches and counselling sessions.</p>
            <div className="mt-4">
              <WhatsAppButton message="Hi, I want to know about the Buuy The Dip trading course and the next batch." />
            </div>
          </div>
          {(email || phone || address) && (
            <div className="card space-y-3 p-6 text-sm">
              <h2 className="text-lg font-bold text-white">Other ways to reach us</h2>
              {email && (
                <p className="flex items-center gap-2 text-ink-muted">
                  <MailIcon className="h-4 w-4 text-sea-light" />
                  <a href={`mailto:${email}`} className="hover:text-white">
                    {email}
                  </a>
                </p>
              )}
              {phone && (
                <p className="text-ink-muted">
                  Phone:{' '}
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-white">
                    {phone}
                  </a>
                </p>
              )}
              {address && <p className="text-ink-muted">{address}</p>}
            </div>
          )}
          <p className="text-xs leading-relaxed text-ink-subtle">
            We can explain how our tools and courses work, but we can’t give personal investment advice or recommendations on
            specific stocks.
          </p>
        </div>
        <div id="enquire" className="card scroll-mt-24 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">Send us a message</h2>
          <div className="mt-6">
            <LeadForm form="contact" submitLabel="Send message" />
          </div>
        </div>
      </div>
    </PageShell>
  );
}
