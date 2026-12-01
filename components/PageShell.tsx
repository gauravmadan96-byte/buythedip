import type { Crumb } from '@/lib/schema';
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { Breadcrumbs } from './Breadcrumbs';
import { JsonLd } from './JsonLd';

/**
 * Standard inner-page header: breadcrumbs, the page's single H1, an
 * intro paragraph, and WebPage + BreadcrumbList JSON-LD.
 */
export function PageShell({
  title,
  intro,
  description,
  path,
  crumbs,
  children,
}: {
  title: string;
  intro: React.ReactNode;
  description: string;
  path: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={[webPageSchema({ name: title, description, path, crumbs }), breadcrumbSchema(crumbs)]} />
      <section className="bg-hero relative -mt-16 overflow-hidden pt-16">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <div className="container relative py-12 sm:py-16">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl">{title}</h1>
          <div className="mt-4 max-w-prose text-lg leading-relaxed text-ink-muted">{intro}</div>
        </div>
      </section>
      {children}
    </>
  );
}
