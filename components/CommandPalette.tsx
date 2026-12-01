'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { curatedWithSlugs, displayTicker } from '@/lib/content/stocks';
import { learnTopics } from '@/lib/content/learn';
import { mainNav } from '@/lib/site';
import { cn } from '@/lib/utils';
import { SearchIcon } from './Icons';

type StockResult = { symbol: string; name: string; exchange: string; slug: string };
type Entry =
  | { kind: 'stock'; id: string; title: string; meta: string; href: string; chartHref: string }
  | { kind: 'page'; id: string; title: string; meta: string; href: string };

export const OPEN_EVENT = 'btd:open-search';

/** Opens the palette from anywhere: openCommandPalette() */
export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const pages: Entry[] = [
  { kind: 'page', id: '/start-here', title: 'Start here: new to investing', meta: 'Page', href: '/start-here' },
  { kind: 'page', id: '/hi/start-here', title: 'नए निवेशकों के लिए रोडमैप (हिंदी)', meta: 'Page', href: '/hi/start-here' },
  ...mainNav.map((n) => ({ kind: 'page' as const, id: n.href, title: n.label, meta: 'Page', href: n.href })),
  ...learnTopics.map((t) => ({ kind: 'page' as const, id: `/learn/${t.slug}`, title: t.title, meta: 'Guide', href: `/learn/${t.slug}` })),
];

const popular: Entry[] = curatedWithSlugs.slice(0, 6).map((s) => ({
  kind: 'stock',
  id: s.symbol,
  title: s.name,
  meta: `${displayTicker(s.symbol)} · ${s.market === 'IN' ? 'NSE' : 'US'}`,
  href: `/fundamental-analysis/${s.slug}`,
  chartHref: `/technical-analysis/${s.slug}`,
}));

/**
 * Global search (⌘K / Ctrl+K or "/"): stocks from the live search API plus
 * site pages and guides. Enter opens the fundamental report; the
 * "Chart" button opens technical analysis.
 */
export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [stocks, setStocks] = useState<StockResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);

  const open = useCallback(() => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    d.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? '');
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_EVENT, open);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_EVENT, open);
    };
  }, [open]);

  const q = query.trim();
  const searchable = q.length >= 2 && /^[\p{L}\p{N} .&'\-]{1,60}$/u.test(q);

  useEffect(() => {
    if (!searchable) return;
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
        const d = await r.json();
        setStocks(r.ok ? d.results : []);
      } catch {
        /* aborted or offline */
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 200);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q, searchable]);

  const entries: Entry[] = useMemo(() => {
    if (!q) return [...popular, ...pages.slice(0, 5)];
    const ql = q.toLowerCase();
    const stockEntries: Entry[] = (searchable ? stocks : []).map((s) => ({
      kind: 'stock',
      id: s.symbol,
      title: s.name,
      meta: `${displayTicker(s.symbol)} · ${s.exchange}`,
      href: `/fundamental-analysis/${s.slug}`,
      chartHref: `/technical-analysis/${s.slug}`,
    }));
    const pageEntries = pages.filter((p) => p.title.toLowerCase().includes(ql)).slice(0, 4);
    return [...stockEntries, ...pageEntries];
  }, [q, searchable, stocks]);

  const go = (href: string, entry?: Entry) => {
    if (entry?.kind === 'stock') track({ event: 'stock_search', search_term: entry.id, tool: href.startsWith('/technical') ? 'technical' : 'fundamental' });
    dialogRef.current?.close();
    router.push(href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, entries.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && entries[active]) {
      e.preventDefault();
      go(entries[active].href, entries[active]);
    }
  };

  const stockList = entries.filter((e) => e.kind === 'stock');
  const pageList = entries.filter((e) => e.kind === 'page');
  const indexOf = (e: Entry) => entries.indexOf(e);

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-label="Search stocks and pages"
      onClose={() => {
        setQuery('');
        setActive(0);
      }}
      onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
      className="mx-auto mt-[12vh] w-[calc(100%-1.5rem)] max-w-xl rounded-2xl border border-navy-700 bg-navy-900/95 p-0 text-white shadow-2xl shadow-black/60 backdrop:bg-navy-950/70 backdrop:backdrop-blur-sm open:animate-pop-in"
    >
      <div className="flex items-center gap-3 border-b border-navy-700/70 px-4">
        <SearchIcon className="h-5 w-5 shrink-0 text-ink-subtle" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search a company, ticker or guide"
          aria-label="Search"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdk-list"
          aria-activedescendant={entries[active] ? `cmdk-${active}` : undefined}
          className="h-14 w-full bg-transparent text-base text-white placeholder:text-ink-subtle focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          maxLength={60}
          autoComplete="off"
        />
        {loading && <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-navy-700 border-t-sea-light" aria-hidden="true" />}
        <kbd className="hidden shrink-0 rounded border border-navy-700 px-1.5 py-0.5 text-[11px] text-ink-subtle sm:block">Esc</kbd>
      </div>

      <div id="cmdk-list" role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
        {entries.length === 0 && (
          <p className="px-3 py-8 text-center text-sm text-ink-muted">
            {loading ? 'Searching…' : searchable ? 'No matching stocks or pages. Try a ticker such as TCS or AAPL.' : 'Keep typing to search stocks.'}
          </p>
        )}
        {stockList.length > 0 && <Group label={q ? 'Stocks' : 'Popular stocks'} />}
        {stockList.map((e) => (
          <Row key={e.id} entry={e} index={indexOf(e)} active={active} setActive={setActive} go={go} />
        ))}
        {pageList.length > 0 && <Group label={q ? 'Pages and guides' : 'Go to'} />}
        {pageList.map((e) => (
          <Row key={e.id} entry={e} index={indexOf(e)} active={active} setActive={setActive} go={go} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-navy-700/70 px-4 py-2.5 text-[11px] text-ink-subtle">
        <span>↑↓ to move · Enter to open</span>
        <span>Data: NSE, BSE and US exchanges</span>
      </div>
    </dialog>
  );
}

function Group({ label }: { label: string }) {
  return <p className="px-3 pb-1 pt-3 text-xs font-medium text-ink-subtle">{label}</p>;
}

function Row({
  entry,
  index,
  active,
  setActive,
  go,
}: {
  entry: Entry;
  index: number;
  active: number;
  setActive: (i: number) => void;
  go: (href: string, e?: Entry) => void;
}) {
  const isActive = index === active;
  return (
    <div
      id={`cmdk-${index}`}
      role="option"
      aria-selected={isActive}
      onMouseMove={() => setActive(index)}
      onClick={() => go(entry.href, entry)}
      className={cn('flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5', isActive && 'bg-navy-800')}
    >
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-white">{entry.title}</span>
        <span className="text-xs text-ink-subtle">{entry.meta}</span>
      </span>
      {entry.kind === 'stock' ? (
        <span className="flex shrink-0 gap-1.5">
          <span className="rounded-md bg-sea/15 px-2 py-1 text-[11px] font-semibold text-sea-light">Report</span>
          <button
            type="button"
            onClick={(ev) => {
              ev.stopPropagation();
              go(entry.chartHref, entry);
            }}
            className="rounded-md border border-navy-700 px-2 py-1 text-[11px] font-semibold text-ink-muted hover:text-white"
          >
            Chart
          </button>
        </span>
      ) : (
        <span className="text-xs text-ink-subtle">{entry.meta === 'Guide' ? 'Read' : 'Open'}</span>
      )}
    </div>
  );
}
