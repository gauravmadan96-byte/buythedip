'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type Item = { label: string; price: number; changePercent: number | null; currency: string; slug?: string };

const REFRESH_MS = 120_000;

function fmt(price: number, currency: string) {
  return price.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Live ticker tape: index levels and popular stocks with today's change.
 * Scrolls slowly, pauses on hover/focus, and is a plain scrollable row for
 * reduced-motion users. Hidden entirely if live data is unavailable.
 */
export function TickerTape() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch('/api/market-pulse')
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d) => {
          if (!alive) return;
          setItems(d.indices);
          setFailed(false);
        })
        .catch(() => alive && setFailed(true));
    load();
    const t = setInterval(() => document.visibilityState === 'visible' && load(), REFRESH_MS);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  if (failed && !items) return null;

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {/* repeat short lists so the tape always fills wide screens */}
      {(items && items.length < 10 ? [...items, ...items] : (items ?? [])).map((it, idx) => {
        const up = (it.changePercent ?? 0) >= 0;
        const body = (
          <>
            <span className="font-medium text-white">{it.label}</span>
            <span className="tabular-nums text-ink-muted">{fmt(it.price, it.currency)}</span>
            {it.changePercent != null && (
              <span className={cn('tabular-nums', up ? 'text-sea-light' : 'text-down')}>
                {up ? '▲' : '▼'} {Math.abs(it.changePercent).toFixed(2)}%
              </span>
            )}
          </>
        );
        return (
          <li key={`${it.label}-${idx}`} className="flex items-center border-r border-navy-700/60 px-5">
            {it.slug ? (
              <Link href={`/fundamental-analysis/${it.slug}`} tabIndex={hidden ? -1 : undefined} className="flex items-center gap-2 py-2 hover:opacity-80">
                {body}
              </Link>
            ) : (
              <span className="flex items-center gap-2 py-2">{body}</span>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="tape relative h-9 overflow-hidden border-b border-navy-700/60 bg-navy-950 text-[13px]" aria-label="Market indices">
      {items ? (
        <div className="tape-track flex w-max animate-marquee">
          {row(false)}
          {row(true)}
        </div>
      ) : (
        <div className="flex h-full items-center gap-8 px-5" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="h-3 w-36 animate-pulse rounded bg-navy-800" />
          ))}
        </div>
      )}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-navy-950 to-transparent" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-navy-950 to-transparent" />
    </div>
  );
}
