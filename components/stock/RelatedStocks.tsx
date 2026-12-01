import Link from 'next/link';
import { displayTicker, relatedStocks } from '@/lib/content/stocks';

export function RelatedStocks({
  symbol,
  market,
  basePath,
  title = 'Analyse related stocks',
}: {
  symbol: string;
  market: 'IN' | 'US';
  basePath: '/fundamental-analysis' | '/technical-analysis';
  title?: string;
}) {
  const items = relatedStocks(symbol, market);
  return (
    <section aria-labelledby="related-heading">
      <h2 id="related-heading" className="text-xl font-bold text-white">
        {title}
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => (
          <li key={s.symbol}>
            <Link href={`${basePath}/${s.slug}`} className="card-link flex items-center justify-between gap-3 p-4">
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-white">{s.name}</span>
                <span className="text-xs text-ink-subtle">{displayTicker(s.symbol)}</span>
              </span>
              <span className="shrink-0 text-xs font-semibold text-sea-light">{s.market === 'IN' ? 'NSE' : 'US'} →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Grid of curated stocks for the tool hub pages. */
export function PopularStocks({ basePath }: { basePath: '/fundamental-analysis' | '/technical-analysis' }) {
  const groups = [
    { title: 'Popular Indian stocks (NSE)', market: 'IN' as const },
    { title: 'Popular US stocks', market: 'US' as const },
  ];
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {groups.map((g) => (
        <section key={g.market} aria-label={g.title}>
          <h3 className="text-base font-semibold text-white">{g.title}</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {relatedStocks('', g.market, 50)
              .filter((s) => s.market === g.market)
              .map((s) => (
                <li key={s.symbol}>
                  <Link
                    href={`${basePath}/${s.slug}`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-navy-700/70 bg-navy-850 px-4 py-3 text-sm transition-colors hover:border-sea/50 hover:bg-navy-800"
                  >
                    <span className="truncate text-white">{s.name}</span>
                    <span className="shrink-0 text-xs font-semibold text-ink-subtle">{displayTicker(s.symbol)}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
