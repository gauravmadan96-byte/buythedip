import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { PopularStocks } from '@/components/stock/RelatedStocks';
import { StockSearch } from '@/components/StockSearch';
import { ButtonLink } from '@/components/ui/Button';
import { technicalGlossary } from '@/lib/analysis/glossary';
import { staticPages } from '@/lib/content/pages';
import { searchStocks, stockSlug } from '@/lib/market';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.technical;
type Props = { searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams;
  return buildMetadata({ ...page, index: page.indexable && !q });
}

export default async function TechnicalAnalysisPage({ searchParams }: Props) {
  const q = (await searchParams).q?.trim().slice(0, 60) ?? '';
  let results: Awaited<ReturnType<typeof searchStocks>> = [];
  let failed = false;
  if (q && /^[\p{L}\p{N} .&'\-]{1,60}$/u.test(q)) {
    try {
      results = await searchStocks(q.toLowerCase());
    } catch {
      failed = true;
    }
  }

  return (
    <PageShell
      title="Technical Stock Analysis"
      description={page.description}
      path={page.path}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Technical Analysis', path: page.path },
      ]}
      intro="Interactive candlestick charts for NSE, BSE and US stocks with RSI, MACD, moving averages, Bollinger Bands, volume, and support and resistance levels, each explained for beginners."
    >
      <section className="container pt-10">
        <div className="max-w-2xl">
          <StockSearch defaultTool="technical" showToolToggle={false} initialQuery={q} />
        </div>
      </section>

      {q && (
        <section className="container pt-8" aria-live="polite">
          <h2 className="text-lg font-semibold text-white">Results for “{q}”</h2>
          {failed ? (
            <p className="mt-3 text-ink-muted">Search is temporarily unavailable. Please try again in a minute.</p>
          ) : results.length === 0 ? (
            <p className="mt-3 text-ink-muted">No NSE, BSE or US stocks matched. Try the ticker symbol, e.g. RELIANCE or AAPL.</p>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {results.map((r) => (
                <li key={r.symbol}>
                  <Link href={`/technical-analysis/${stockSlug(r.name, r.symbol)}`} className="card-link flex items-center justify-between gap-3 p-4">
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
      )}

      <section className="container py-14" aria-labelledby="popular-heading">
        <h2 id="popular-heading" className="section-title">
          Popular charts
        </h2>
        <div className="mt-8">
          <PopularStocks basePath="/technical-analysis" />
        </div>
      </section>

      <section className="border-t border-navy-700/60 bg-navy-900" aria-labelledby="ind-heading">
        <div className="container py-14">
          <h2 id="ind-heading" className="section-title">
            Indicators explained
          </h2>
          <p className="section-lead">Every chart includes these indicators, calculated from real price history. Here is what each one tells you.</p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(technicalGlossary).map((g) => (
              <div key={g.label} className="card">
                <dt className="font-semibold text-white">{g.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-muted">{g.what}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 rounded-2xl border border-sea/30 bg-sea/10 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <p className="font-semibold text-white">Want to learn technical analysis? Explore our offline stock market classes.</p>
            <div className="mt-4 flex shrink-0 gap-3 sm:mt-0">
              <ButtonLink href="/offline-stock-market-classes">View classes</ButtonLink>
              <ButtonLink href="/learn/technical-analysis" variant="secondary">
                Free guide
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
