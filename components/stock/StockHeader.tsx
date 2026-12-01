import type { Quote } from '@/lib/market/types';
import { displayTicker } from '@/lib/content/stocks';
import { formatDate, formatLarge, formatPrice } from '@/lib/format';
import { cn } from '@/lib/utils';

/** Price block with change, market cap and a clear delayed-data label. */
export function StockHeader({ quote, title }: { quote: Quote; title: string }) {
  const up = (quote.change ?? 0) >= 0;
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded bg-navy-700/70 px-2 py-0.5 font-semibold text-white">{displayTicker(quote.symbol)}</span>
          <span className="text-ink-subtle">{quote.exchange}</span>
          <span className="text-ink-subtle">·</span>
          <span className="text-ink-subtle">{quote.currency}</span>
        </div>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.75rem]">{title}</h1>
      </div>
      <div className="lg:text-right">
        <p className="font-display text-4xl font-bold tabular-nums text-white">{formatPrice(quote.price, quote.currency)}</p>
        {quote.change != null && quote.changePercent != null && (
          <p className={cn('mt-1 text-sm font-semibold tabular-nums', up ? 'text-sea-light' : 'text-red-400')}>
            {up ? '▲' : '▼'} {formatPrice(Math.abs(quote.change), quote.currency)} ({up ? '+' : ''}
            {quote.changePercent.toFixed(2)}%)
          </p>
        )}
        <p className="mt-2 text-sm text-ink-muted">Market cap {formatLarge(quote.marketCap, quote.currency)}</p>
        <p className="mt-0.5 text-xs text-ink-subtle">
          {quote.delayMinutes ? `Delayed ${quote.delayMinutes} min` : 'Last price'}, {formatDate(quote.asOf, true)}
        </p>
      </div>
    </div>
  );
}
