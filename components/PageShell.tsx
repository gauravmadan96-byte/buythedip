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
      <section className="border-b border-navy-700/60 bg-navy-900">
        <div className="container py-10 sm:py-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>
          <div className="mt-4 max-w-prose text-lg leading-relaxed text-ink-muted">{intro}</div>
        </div>
      </section>
      {children}
    </>
  );
}
