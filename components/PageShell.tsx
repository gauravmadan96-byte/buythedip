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
      <section className="relative -mt-16 overflow-hidden border-b border-navy-700/60 pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-48 left-1/4 h-[420px] w-[820px] rounded-full bg-[radial-gradient(closest-side,rgba(31,178,122,.16),transparent)] blur-2xl" />
        <div className="container relative py-12 sm:py-16">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">{title}</h1>
          <div className="mt-4 max-w-prose text-lg leading-relaxed text-ink-muted">{intro}</div>
        </div>
      </section>
      {children}
    </>
  );
}
