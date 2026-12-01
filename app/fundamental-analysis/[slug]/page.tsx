import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { ReportDownload } from '@/components/leads/ReportDownload';
import { DataNotice } from '@/components/stock/DataNotice';
import { FinancialsChart } from '@/components/stock/FinancialsChart';
import { RelatedStocks } from '@/components/stock/RelatedStocks';
import { SectionNav } from '@/components/stock/SectionNav';
import { StockAssistant } from '@/components/stock/StockAssistant';
import { StockHeader } from '@/components/stock/StockHeader';
import { MetricCard, ProgressBar, ScoreGauge } from '@/components/stock/ui';
import { ButtonLink } from '@/components/ui/Button';
import { analyseFundamentals } from '@/lib/analysis/fundamental';
import { fundamentalGlossary as G } from '@/lib/analysis/glossary';
import { displayTicker, isCurated } from '@/lib/content/stocks';
import { formatLarge, formatPct, formatPrice, formatRatio } from '@/lib/format';
import { getCompany, resolveStockSlug } from '@/lib/market';
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

// Rendered on first request, then cached and refreshed hourly (ISR).
export const revalidate = 3600;
export function generateStaticParams() {
  return []; // don't hit the data provider during `next build`
}

type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const resolved = await resolveStockSlug(slug);
  if (!resolved) return null;
  const company = await getCompany(resolved.symbol);
  if (!company) return null;
  return { resolved, company, report: analyseFundamentals(company) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) return { title: 'Stock not found', robots: { index: false } };
  const { company, report, resolved } = data;
  const name = company.quote.name;
  const t = displayTicker(company.quote.symbol);
  const m = report.metrics;
  const bits = [
    m.pe.value != null && `P/E ${m.pe.value.toFixed(1)}`,
    m.roe.value != null && `ROE ${formatPct(m.roe.value)}`,
    m.debtToEquity.value != null && `debt-to-equity ${m.debtToEquity.value.toFixed(2)}`,
    m.revenueGrowth.secondary != null && `3-yr revenue growth ${formatPct(m.revenueGrowth.secondary)}`,
  ].filter(Boolean);

  return buildMetadata({
    title: `${name} (${t}) Fundamental Analysis: Score, Ratios & Growth`,
    description: `${name} fundamental analysis${report.score != null ? `: score ${report.score}/100 (${report.scoreLabel.toLowerCase()})` : ''}. ${bits.join(', ')}. Growth, profitability, cash flow and risks explained simply.`.slice(0, 300),
    path: `/fundamental-analysis/${resolved.slug}`,
    // Only curated stocks with complete data are indexed — no thin pages.
    index: isCurated(company.quote.symbol) && report.dataComplete,
  });
}

export default async function StockFundamentalPage({ params }: Props) {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) notFound();
  const { company, report, resolved } = data;
  if (resolved.slug !== slug) permanentRedirect(`/fundamental-analysis/${resolved.slug}`);

  const { quote, profile, stats } = company;
  const fcur = company.financialCurrency ?? quote.currency;
  const t = displayTicker(quote.symbol);
  const path = `/fundamental-analysis/${resolved.slug}`;
  const title = `${quote.name} Fundamental Analysis`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Fundamental Analysis', path: '/fundamental-analysis' },
    { name: `${quote.name} (${t})`, path },
  ];
  const m = report.metrics;
  const desc = profile.description && profile.description.length > 700 ? `${profile.description.slice(0, 700).replace(/\s\S*$/, '')}…` : profile.description;

  const cards = [
    { g: G.revenueGrowth, mm: m.revenueGrowth, value: formatPct(m.revenueGrowth.value, 1, true), sub: m.revenueGrowth.secondary != null ? `${formatPct(m.revenueGrowth.secondary)} a year over 3 years` : 'Latest year' },
    { g: G.profitGrowth, mm: m.profitGrowth, value: formatPct(m.profitGrowth.value, 1, true), sub: m.profitGrowth.secondary != null ? `${formatPct(m.profitGrowth.secondary)} a year over 3 years` : 'Latest year' },
    { g: G.eps, mm: m.eps, value: formatPrice(stats.eps, quote.currency), sub: 'Trailing 12 months' },
    { g: G.pe, mm: m.pe, value: formatRatio(m.pe.value, 1, '×') },
    { g: G.pb, mm: m.pb, value: formatRatio(m.pb.value, 2, '×') },
    { g: G.roe, mm: m.roe, value: formatPct(m.roe.value) },
    { g: G.roce, mm: m.roce, value: formatPct(m.roce.value), sub: report.isFinancialSector ? 'Not applicable' : 'Latest fiscal year' },
    { g: G.debtToEquity, mm: m.debtToEquity, value: formatRatio(m.debtToEquity.value), sub: report.isFinancialSector ? 'Not applicable' : undefined },
    { g: G.dividendYield, mm: m.dividendYield, value: formatPct(m.dividendYield.value, 2) },
    { g: G.netMargin, mm: m.netMargin, value: formatPct(m.netMargin.value) },
    { g: G.operatingMargin, mm: m.operatingMargin, value: formatPct(m.operatingMargin.value) },
    { g: G.cashFlow, mm: m.cashFlow, value: formatLarge(m.cashFlow.value, fcur), sub: `Operating · Free cash flow ${formatLarge(m.cashFlow.secondary ?? null, fcur)}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: `${title} (${t})`, description: `Fundamental analysis of ${quote.name}`, path, crumbs }),
          breadcrumbSchema(crumbs),
        ]}
      />

      {/* ── Header ── */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-48 right-0 h-[420px] w-[820px] rounded-full bg-[radial-gradient(closest-side,rgba(31,178,122,.16),transparent)] blur-2xl" />
        <div className="container relative py-8 sm:py-12">
          <Breadcrumbs items={crumbs} />
          <div className="mt-5">
            <StockHeader quote={quote} title={title} />
          </div>
          <nav className="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Analysis type">
            <span className="rounded-lg bg-sea px-3 py-1.5 font-semibold text-white">Fundamental</span>
            <Link href={`/technical-analysis/${resolved.slug}`} className="rounded-lg border border-navy-700 px-3 py-1.5 text-ink-muted hover:text-white">
              Technical
            </Link>
          </nav>
        </div>
      </section>

      <SectionNav
        items={[
          { id: 'overview', label: 'Overview' },
          { id: 'metrics', label: 'Key metrics' },
          { id: 'ask', label: 'Ask a question' },
          { id: 'performance', label: 'Performance & risks' },
          { id: 'report', label: 'Full report' },
          { id: 'related', label: 'Related stocks' },
        ]}
      />

      <div className="container space-y-16 py-12">
        {!report.dataComplete && (
          <div role="note" className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
            Some data is unavailable for this company ({report.missing.join(', ')}), so parts of the analysis are limited. We never
            fill gaps with estimates.
          </div>
        )}

        {/* ── Score + overview ── */}
        <section id="overview" className="grid scroll-mt-32 gap-6 lg:grid-cols-[1fr_1.3fr]" aria-labelledby="score-heading">
          <div className="card flex flex-col gap-6 p-6 sm:p-8">
            <h2 id="score-heading" className="text-lg font-bold text-white">
              Fundamental score
            </h2>
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <ScoreGauge score={report.score} label={report.scoreLabel} />
              <ul className="w-full flex-1 space-y-3">
                {report.categories.map((c) => (
                  <li key={c.category}>
                    <div className="flex justify-between text-sm">
                      <span className="text-ink-muted">{c.label}</span>
                      <span className="tabular-nums text-white">{c.max ? `${Math.round((c.pct ?? 0) * 25)}/25` : 'n/a'}</span>
                    </div>
                    <ProgressBar value={c.pct} className="mt-1.5" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-navy-950/60 p-4">
              <p className="text-sm">
                <span className="font-semibold text-white">Financial health: {report.health.label}.</span>{' '}
                <span className="text-ink-muted">{report.health.detail}</span>
              </p>
            </div>
            <div>
              <ReportDownload symbol={quote.symbol} companyName={quote.name} className="w-full" />
              <p className="mt-2 text-center text-xs text-ink-subtle">Free PDF: 5-year financials, score breakdown and technical snapshot.</p>
            </div>
          </div>

          <div className="card p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white">About {quote.name}</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              {[
                ['Sector', profile.sector],
                ['Industry', profile.industry],
                ['Exchange', quote.exchange],
                ['Market cap', formatLarge(quote.marketCap, quote.currency)],
                ['52-week range', `${formatPrice(quote.fiftyTwoWeekLow, quote.currency)} – ${formatPrice(quote.fiftyTwoWeekHigh, quote.currency)}`],
                ['Employees', profile.employees?.toLocaleString('en-IN')],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-ink-subtle">{k}</dt>
                  <dd className="mt-0.5 font-medium text-white">{v || '—'}</dd>
                </div>
              ))}
            </dl>
            {desc && <p className="mt-6 text-sm leading-relaxed text-ink-muted">{desc}</p>}
            {profile.website && (
              <a href={profile.website} target="_blank" rel="noopener noreferrer nofollow" className="mt-4 inline-block text-sm text-sea-light hover:underline">
                Company website ↗
              </a>
            )}
          </div>
        </section>

        {/* ── Metrics ── */}
        <section id="metrics" className="scroll-mt-32" aria-labelledby="metrics-heading">
          <h2 id="metrics-heading" className="section-title">
            Key metrics for {quote.name}
          </h2>
          <p className="section-lead">Each metric is rated against common benchmarks. Open “What does this mean?” for a plain-language explanation.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(({ g, mm, value, sub }) => (
              <MetricCard key={mm.key} label={g.label} value={value} sub={sub} rating={mm.rating} insight={mm.insight} what={g.what} why={g.why} />
            ))}
          </div>
        </section>

        {/* ── Ask ── */}
        <section id="ask" className="scroll-mt-32" aria-labelledby="ask-heading">
          <StockAssistant symbol={quote.symbol} companyName={quote.name} />
        </section>

        {/* ── Financial performance ── */}
        <section id="performance" className="grid scroll-mt-32 gap-6 lg:grid-cols-[1.4fr_1fr]" aria-labelledby="perf-heading">
          <div className="card p-6">
            <h2 id="perf-heading" className="text-lg font-bold text-white">
              Financial performance
            </h2>
            <p className="mt-1 text-sm text-ink-subtle">Annual revenue and net profit, {fcur}</p>
            <div className="mt-6">
              <FinancialsChart history={report.history} currency={fcur} />
            </div>
          </div>
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-white">Strengths</h2>
              {report.strengths.length ? (
                <ul className="mt-4 space-y-2.5">
                  {report.strengths.map((s) => (
                    <li key={s} className="flex gap-2.5 text-sm text-ink-muted">
                      <span className="mt-0.5 text-sea-light" aria-hidden="true">✓</span>
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-ink-muted">No standout strengths in the financial data.</p>
              )}
            </div>
            <div className="card p-6">
              <h2 className="text-lg font-bold text-white">Business &amp; financial risks</h2>
              <ul className="mt-4 space-y-2.5">
                {report.risks.map((r) => (
                  <li key={r} className="flex gap-2.5 text-sm text-ink-muted">
                    <span className="mt-0.5 text-amber-300" aria-hidden="true">!</span>
                    {r}
                  </li>
                ))}
                <li className="flex gap-2.5 text-sm text-ink-muted">
                  <span className="mt-0.5 text-amber-300" aria-hidden="true">!</span>
                  Competition, regulation and management decisions aren’t visible in financial data. Read the latest annual report.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── Download CTA ── */}
        <section id="report" className="flex scroll-mt-32 flex-col items-start justify-between gap-6 rounded-3xl border border-sea/30 bg-gradient-to-r from-sea/10 to-transparent p-6 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold text-white">Get the complete {t} research report</h2>
            <p className="mt-2 max-w-xl text-sm text-ink-muted">
              Download the full PDF with a 5-year financial table, the point-by-point score breakdown, a technical snapshot with
              support and resistance levels, and a glossary of every metric.
            </p>
          </div>
          <ReportDownload symbol={quote.symbol} companyName={quote.name} className="shrink-0" />
        </section>

        {/* ── Learn CTA ── */}
        <section className="grid gap-4 sm:grid-cols-2">
          <Link href="/learn/fundamental-analysis" className="card-link p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-sea-light">Learn</p>
            <h2 className="mt-1 text-lg font-semibold text-white">How to read these numbers yourself</h2>
            <p className="mt-1 text-sm text-ink-muted">Our free guide to fundamental analysis, P/E, ROE and more.</p>
          </Link>
          <Link href="/offline-stock-market-classes" className="card-link p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-sea-light">Classroom training</p>
            <h2 className="mt-1 text-lg font-semibold text-white">Learn stock analysis with an instructor</h2>
            <p className="mt-1 text-sm text-ink-muted">Explore our offline stock market classes.</p>
          </Link>
        </section>

        <div id="related" className="scroll-mt-32">
          <RelatedStocks symbol={quote.symbol} market={quote.market} basePath="/fundamental-analysis" />
        </div>

        <DataNotice source={company.source} fetchedAt={company.fetchedAt} />

        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/technical-analysis/${resolved.slug}`} variant="secondary">
            View {t} technical analysis →
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
