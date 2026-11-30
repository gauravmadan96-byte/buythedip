import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { PopularStocks } from '@/components/stock/RelatedStocks';
import { StockSearch } from '@/components/StockSearch';
import { ButtonLink } from '@/components/ui/Button';
import { fundamentalGlossary } from '@/lib/analysis/glossary';
import { staticPages } from '@/lib/content/pages';
import { searchStocks, stockSlug } from '@/lib/market';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.fundamental;
type Props = { searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams;
  // Search result pages are useful to visitors but thin for Google → noindex.
  return buildMetadata({ ...page, index: page.indexable && !q });
}

export default async function FundamentalAnalysisPage({ searchParams }: Props) {
  const q = (await searchParams).q?.trim().slice(0, 60) ?? '';

  return (
    <PageShell
      title="Fundamental Stock Analysis"
      description={page.description}
      path={page.path}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Fundamental Analysis', path: page.path },
      ]}
      intro="Search any NSE, BSE or US-listed company to see its growth, profitability, valuation and financial health, with a score out of 100 and every metric explained in plain language."
    >
      <section className="container pt-10">
        <div className="max-w-2xl">
          <StockSearch defaultTool="fundamental" showToolToggle={false} initialQuery={q} />
        </div>
      </section>

      {q && <SearchResults q={q} />}

      <section className="container py-14" aria-labelledby="popular-heading">
        <h2 id="popular-heading" className="section-title">
          Popular stocks to analyse
        </h2>
        <div className="mt-8">
          <PopularStocks basePath="/fundamental-analysis" />
        </div>
      </section>

      <section className="border-t border-navy-700/60 bg-navy-900" aria-labelledby="included-heading">
        <div className="container py-14">
          <h2 id="included-heading" className="section-title">
            What the free analysis includes
          </h2>
          <p className="section-lead">
            Every report is built from the company’s reported financial statements and live market data, never estimates. Each
            number comes with an explanation of what it means and why it matters.
          </p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(fundamentalGlossary).map((g) => (
              <div key={g.label} className="card">
                <dt className="font-semibold text-white">{g.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-muted">{g.what}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/learn/fundamental-analysis" variant="secondary">
              Learn fundamental analysis
            </ButtonLink>
            <ButtonLink href="/technical-analysis" variant="secondary">
              Try the technical analysis tool
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

async function SearchResults({ q }: { q: string }) {
  let results: Awaited<ReturnType<typeof searchStocks>> = [];
  let failed = false;
  try {
    results = /^[\p{L}\p{N} .&'\-]{1,60}$/u.test(q) ? await searchStocks(q.toLowerCase()) : [];
  } catch {
    failed = true;
  }
  return (
    <section className="container pt-8" aria-live="polite">
      <h2 className="text-lg font-semibold text-white">
        Results for “{q}”
      </h2>
      {failed ? (
        <p className="mt-3 text-ink-muted">Search is temporarily unavailable. Please try again in a minute.</p>
      ) : results.length === 0 ? (
        <p className="mt-3 text-ink-muted">No NSE, BSE or US stocks matched. Try the company’s ticker symbol, e.g. TCS, INFY or MSFT.</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {results.map((r) => (
            <li key={r.symbol}>
              <Link
                href={`/fundamental-analysis/${stockSlug(r.name, r.symbol)}`}
                className="card-link flex items-center justify-between gap-3 p-4"
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-white">{r.name}</span>
                  <span className="text-xs text-ink-subtle">{r.symbol.replace(/\.(NS|BO)$/, '')}</span>
                </span>
                <span className="shrink-0 rounded bg-navy-700/70 px-2 py-0.5 text-xs font-semibold text-ink-muted">{r.exchange}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
