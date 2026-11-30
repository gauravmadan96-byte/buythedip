import type { LegalSection } from '@/lib/content/legal';
import { PageShell } from './PageShell';
import { formatDate } from '@/lib/format';

export function LegalPage({ title, description, path, updated, sections }: { title: string; description: string; path: string; updated: string; sections: LegalSection[] }) {
  return (
    <PageShell
      title={title}
      description={description}
      path={path}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: title, path },
      ]}
      intro={<span className="text-base">Last updated {formatDate(updated)}</span>}
    >
      <div className="container py-12">
        <div className="max-w-prose space-y-8">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-bold text-white">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 leading-7 text-ink-muted">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
