import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { DataNotice } from '@/components/stock/DataNotice';
import { PriceChart } from '@/components/stock/PriceChart';
import { RelatedStocks } from '@/components/stock/RelatedStocks';
import { SectionNav } from '@/components/stock/SectionNav';
import { StockHeader } from '@/components/stock/StockHeader';
import { ButtonLink } from '@/components/ui/Button';
import { analyseTechnicals, chartSeries, type Bias } from '@/lib/analysis/technical';
import { technicalGlossary as G } from '@/lib/analysis/glossary';
import { displayTicker, isCurated } from '@/lib/content/stocks';
import { formatNumber, formatPrice, formatRatio } from '@/lib/format';
import { getCandles, getQuote, provider, resolveStockSlug } from '@/lib/market';
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';

export const revalidate = 900; // refresh every 15 minutes
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const resolved = await resolveStockSlug(slug);
  if (!resolved) return null;
  const [quote, candles] = await Promise.all([getQuote(resolved.symbol), getCandles(resolved.symbol, '1d')]);
  if (!quote) return null;
  return { resolved, quote, candles, report: analyseTechnicals(candles) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await load((await params).slug);
  if (!data) return { title: 'Stock not found', robots: { index: false } };
  const { quote, report, resolved } = data;
  const t = displayTicker(quote.symbol);
  const r = report;
  return buildMetadata({
    title: `${quote.name} (${t}) Technical Analysis: Chart, RSI, MACD & Support Levels`,
    description: r
      ? `${quote.name} technical analysis: ${r.trend.label.toLowerCase()}, RSI ${r.indicators.rsi?.toFixed(0) ?? '—'}, ${r.bias.toLowerCase()} overall bias. Interactive candlestick chart with moving averages, MACD, Bollinger Bands and support & resistance.`
      : `${quote.name} interactive candlestick chart with technical indicators explained for beginners.`,
    path: `/technical-analysis/${resolved.slug}`,
    index: isCurated(quote.symbol) && !!r && r.candleCount >= 200,
  });
}

const biasText: Record<Bias, string> = { Bullish: 'lean positive', Neutral: 'are mixed', Bearish: 'lean negative' };

const biasStyle: Record<Bias, string> = {
  Bullish: 'text-sea-light bg-sea/15 border-sea/30',
  Neutral: 'text-ink-muted bg-navy-700/50 border-navy-700',
  Bearish: 'text-red-300 bg-red-500/10 border-red-400/30',
};

export default async function StockTechnicalPage({ params }: Props) {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) notFound();
  const { quote, candles, report, resolved } = data;
  if (resolved.slug !== slug) permanentRedirect(`/technical-analysis/${resolved.slug}`);

  const t = displayTicker(quote.symbol);
  const cur = quote.currency;
  const path = `/technical-analysis/${resolved.slug}`;
  const title = `${quote.name} Technical Analysis`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Technical Analysis', path: '/technical-analysis' },
    { name: `${quote.name} (${t})`, path },
  ];
  const i = report?.indicators;

  const rows: { label: string; value: string; note: string }[] = i
    ? [
        { label: 'RSI (14)', value: formatRatio(i.rsi, 1), note: i.rsi == null ? '' : i.rsi >= 70 ? 'Overbought' : i.rsi <= 30 ? 'Oversold' : 'Neutral zone' },
        { label: 'MACD (12, 26)', value: formatRatio(i.macd, 2), note: i.macd != null && i.macdSignal != null ? (i.macd > i.macdSignal ? 'Above signal' : 'Below signal') : '' },
        { label: 'MACD signal (9)', value: formatRatio(i.macdSignal, 2), note: '' },
        { label: 'SMA 20', value: formatPrice(i.sma20, cur), note: i.sma20 ? (report!.lastClose > i.sma20 ? 'Price above' : 'Price below') : '' },
        { label: 'SMA 50', value: formatPrice(i.sma50, cur), note: i.sma50 ? (report!.lastClose > i.sma50 ? 'Price above' : 'Price below') : '' },
        { label: 'SMA 200', value: formatPrice(i.sma200, cur), note: i.sma200 ? (report!.lastClose > i.sma200 ? 'Price above' : 'Price below') : 'Needs 200 days of data' },
        { label: 'EMA 20', value: formatPrice(i.ema20, cur), note: i.ema20 ? (report!.lastClose > i.ema20 ? 'Price above' : 'Price below') : '' },
        { label: 'Bollinger upper', value: formatPrice(i.bbUpper, cur), note: '' },
        { label: 'Bollinger lower', value: formatPrice(i.bbLower, cur), note: i.bbWidthPct != null ? `Band width ${i.bbWidthPct.toFixed(1)}%` : '' },
        { label: 'Volume (last day)', value: formatNumber(i.volume), note: i.volumeRatio != null ? `${i.volumeRatio.toFixed(2)}× 20-day average` : '' },
      ]
    : [];

  return (
    <>
      <JsonLd data={[webPageSchema({ name: `${title} (${t})`, description: `Technical analysis of ${quote.name}`, path, crumbs }), breadcrumbSchema(crumbs)]} />

      <section className="relative -mt-16 overflow-hidden pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-48 right-0 h-[420px] w-[820px] rounded-full bg-[radial-gradient(closest-side,rgba(31,178,122,.16),transparent)] blur-2xl" />
        <div className="container relative py-8 sm:py-12">
          <Breadcrumbs items={crumbs} />
          <div className="mt-5">
            <StockHeader quote={quote} title={title} />
          </div>
          <nav className="mt-6 flex flex-wrap gap-2 text-sm" aria-label="Analysis type">
            <Link href={`/fundamental-analysis/${resolved.slug}`} className="rounded-lg border border-navy-700 px-3 py-1.5 text-ink-muted hover:text-white">
              Fundamental
            </Link>
            <span className="rounded-lg bg-sea px-3 py-1.5 font-semibold text-white">Technical</span>
          </nav>
        </div>
      </section>

      <SectionNav
        items={[
          { id: 'summary', label: 'Summary' },
          { id: 'chart', label: 'Chart' },
          { id: 'indicators', label: 'Indicators & levels' },
          { id: 'explain', label: 'How to read it' },
        ]}
      />

      <div className="container space-y-14 py-12">
        {!report ? (
          <div role="note" className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-6 text-amber-100">
            Not enough price history is available for {quote.name} to calculate technical indicators reliably.
          </div>
        ) : (
          <>
            {/* ── Summary ── */}
            <section id="summary" className="grid scroll-mt-32 gap-6 lg:grid-cols-3" aria-labelledby="summary-heading">
              <div className="card p-6 lg:col-span-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 id="summary-heading" className="text-lg font-bold text-white">
                    Technical summary
                  </h2>
                  <span className={cn('rounded-full border px-3 py-0.5 text-xs font-semibold', biasStyle[report.bias])}>Indicators {biasText[report.bias]}</span>
                </div>
                <p className="mt-4 leading-relaxed text-ink-muted">{report.summary}</p>
                <p className="mt-3 text-xs text-ink-subtle">
                  Based on daily candles up to {report.lastTime}. This describes what the indicators show about past prices. It is not a prediction or a buy or sell recommendation.
                </p>
              </div>
              <div className="card p-6">
                <h2 className="text-lg font-bold text-white">Trend</h2>
                <p className="mt-3 text-2xl font-bold text-white">{report.trend.label}</p>
                <p className="mt-2 text-sm text-ink-muted">{report.trend.detail}.</p>
              </div>
            </section>

            {/* ── Chart ── */}
            <section id="chart" className="scroll-mt-32" aria-labelledby="chart-heading">
              <h2 id="chart-heading" className="sr-only">
                Interactive chart
              </h2>
              <PriceChart symbol={quote.symbol} initial={{ candles, series: chartSeries(candles), levels: report.levels }} />
            </section>

            {/* ── Indicators + levels ── */}
            <section id="indicators" className="grid scroll-mt-32 gap-6 lg:grid-cols-[1.3fr_1fr]" aria-labelledby="ind-heading">
              <div className="card p-6">
                <h2 id="ind-heading" className="text-lg font-bold text-white">
                  Indicator readings
                </h2>
                <table className="mt-4 w-full text-sm">
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.label} className="border-b border-navy-700/50 last:border-0">
                        <th scope="row" className="py-2.5 pr-3 text-left font-medium text-ink-muted">
                          {r.label}
                        </th>
                        <td className="py-2.5 text-right tabular-nums text-white">{r.value}</td>
                        <td className="py-2.5 pl-3 text-right text-xs text-ink-subtle">{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="space-y-6">
                <div className="card p-6">
                  <h2 className="text-lg font-bold text-white">Support &amp; resistance</h2>
                  {report.levels.length === 0 ? (
                    <p className="mt-3 text-sm text-ink-muted">No clear levels in recent price action.</p>
                  ) : (
                    <ul className="mt-4 space-y-2">
                      {[...report.levels]
                        .sort((a, b) => b.price - a.price)
                        .map((l) => (
                          <li key={`${l.type}${l.price}`} className="flex items-center justify-between text-sm">
                            <span className={l.type === 'support' ? 'text-sea-light' : 'text-red-300'}>{l.type === 'support' ? 'Support' : 'Resistance'}</span>
                            <span className="tabular-nums text-white">{formatPrice(l.price, cur)}</span>
                            <span className="text-xs text-ink-subtle">{l.touches} touches</span>
                          </li>
                        ))}
                    </ul>
                  )}
                  <p className="mt-4 text-xs text-ink-subtle">Last close: {formatPrice(report.lastClose, cur)}</p>
                </div>
                <div className="card p-6">
                  <h2 className="text-lg font-bold text-white">Signals</h2>
                  <ul className="mt-4 space-y-3">
                    {report.signals.map((s) => (
                      <li key={s.indicator} className="text-sm">
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-white">{s.indicator}</span>
                          <span className={cn('rounded-full border px-2 py-0.5 text-[11px] font-semibold', biasStyle[s.bias])}>{s.bias}</span>
                        </span>
                        <span className="mt-1 block text-ink-muted">{s.reading}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ── Education ── */}
        <section id="explain" className="scroll-mt-32" aria-labelledby="explain-heading">
          <h2 id="explain-heading" className="section-title">
            How to read this chart
          </h2>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(G).map((g) => (
              <div key={g.label} className="card p-5">
                <dt className="font-semibold text-white">{g.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-muted">{g.what}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-sea/30 bg-gradient-to-r from-sea/10 to-transparent p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold text-white">Want to learn technical analysis?</h2>
            <p className="mt-2 text-sm text-ink-muted">Explore our offline stock market classes and practise reading charts like this one with an instructor.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href="/offline-stock-market-classes">Explore offline classes</ButtonLink>
            <ButtonLink href={`/fundamental-analysis/${resolved.slug}`} variant="secondary">
              {t} fundamentals
            </ButtonLink>
          </div>
        </section>

        <RelatedStocks symbol={quote.symbol} market={quote.market} basePath="/technical-analysis" title="More stock charts" />

        <DataNotice
          source={provider.attribution}
          fetchedAt={quote.asOf ?? new Date().toISOString()}
          extra={quote.delayMinutes ? `Prices are delayed by about ${quote.delayMinutes} minutes.` : undefined}
        />
      </div>
    </>
  );
}
