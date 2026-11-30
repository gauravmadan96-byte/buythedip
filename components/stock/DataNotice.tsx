import Link from 'next/link';
import { formatDate } from '@/lib/format';

/** Data source disclosure + last updated + educational disclaimer. */
export function DataNotice({ source, fetchedAt, extra }: { source: string; fetchedAt: string; extra?: string }) {
  return (
    <aside className="rounded-xl border border-navy-700/70 bg-navy-900 p-5 text-xs leading-relaxed text-ink-subtle">
      <p>
        <strong className="font-semibold text-ink-muted">Data source:</strong> {source}. Prices may be delayed. Financial
        statements are annual figures as reported. <strong className="font-semibold text-ink-muted">Last updated:</strong>{' '}
        {formatDate(fetchedAt, true)}.{extra ? ` ${extra}` : ''}
      </p>
      <p className="mt-2">
        This analysis is generated automatically from public data for educational purposes. It is not investment advice or a
        recommendation to buy or sell any security. Data can contain errors; verify important figures in the company’s
        filings before making decisions. <Link href="/disclaimer" className="underline hover:text-ink-muted">Full disclaimer</Link>.
      </p>
    </aside>
  );
}
