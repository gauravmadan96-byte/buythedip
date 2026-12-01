'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { SearchIcon } from './Icons';

type Tool = 'fundamental' | 'technical';
const toolPath: Record<Tool, string> = {
  fundamental: '/fundamental-analysis',
  technical: '/technical-analysis',
};

type Result = { symbol: string; name: string; exchange: string; market: 'IN' | 'US'; slug: string };

const VALID = /^[\p{L}\p{N} .&'\-]{1,60}$/u;

/**
 * Stock search with live suggestions (combobox pattern).
 * Picking a suggestion opens that stock's report; pressing Enter without
 * a pick goes to the tool page's search results. Without JavaScript it
 * degrades to a plain GET form.
 */
export function StockSearch({
  defaultTool = 'fundamental',
  showToolToggle = true,
  autoFocus = false,
  initialQuery = '',
}: {
  defaultTool?: Tool;
  showToolToggle?: boolean;
  autoFocus?: boolean;
  initialQuery?: string;
}) {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-list`;
  const [tool, setTool] = useState<Tool>(defaultTool);
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Result[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const abortRef = useRef<AbortController | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const trimmed = query.trim();
  const searchable = trimmed.length >= 2 && VALID.test(trimmed);
  const shownResults = searchable ? results : [];

  // Debounced live search
  useEffect(() => {
    if (!searchable) return;
    const t = setTimeout(async () => {
      setLoading(true);
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, { signal: ctrl.signal });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Search failed');
        setResults(data.results);
        setError('');
        setActive(-1);
      } catch (e) {
        if ((e as Error).name !== 'AbortError') {
          setResults([]);
          setError((e as Error).message);
        }
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [trimmed, searchable]);

  // Close on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  function go(r: Result) {
    track({ event: 'stock_search', search_term: r.symbol, tool });
    setOpen(false);
    router.push(`${toolPath[tool]}/${r.slug}`);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = query.trim().replace(/\s+/g, ' ');
    if (!q) return setError('Enter a company name or ticker, e.g. Infosys or AAPL.');
    if (!VALID.test(q)) return setError('Use letters, numbers and spaces only (max 60 characters).');
    if (active >= 0 && shownResults[active]) return go(shownResults[active]);
    setError('');
    track({ event: 'stock_search', search_term: q, tool });
    setOpen(false);
    router.push(`${toolPath[tool]}?q=${encodeURIComponent(q)}`);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || shownResults.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % shownResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a <= 0 ? shownResults.length - 1 : a - 1));
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  const showList = open && searchable;

  return (
    <form role="search" action={toolPath[tool]} method="get" onSubmit={onSubmit} className="w-full" noValidate>
      {showToolToggle && (
        <div className="mb-3 inline-flex rounded-lg border border-navy-700 bg-navy-900 p-1" role="radiogroup" aria-label="Choose analysis type">
          {(['fundamental', 'technical'] as Tool[]).map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={tool === t}
              onClick={() => setTool(t)}
              className={cn(
                'rounded-md px-4 py-1.5 text-sm font-medium capitalize transition-colors',
                tool === t ? 'bg-sea text-navy-950' : 'text-ink-muted hover:text-white',
              )}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Company name or stock ticker
        </label>
        <div ref={wrapRef} className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
          <input
            id={id}
            name="q"
            type="search"
            role="combobox"
            aria-expanded={showList}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setError('');
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder="Search a company or ticker, e.g. Infosys, AAPL"
            autoComplete="off"
            autoFocus={autoFocus}
            maxLength={60}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            className="h-12 w-full rounded-lg border border-navy-700 bg-white pl-12 pr-10 text-base text-navy placeholder:text-slate-500 focus:border-sea focus:outline-none focus:ring-2 focus:ring-sea/40"
          />
          {loading && searchable && (
            <span className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-slate-300 border-t-sea" aria-hidden="true" />
          )}

          {showList && (
            <ul
              id={listId}
              role="listbox"
              data-lenis-prevent
              className="absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-auto rounded-lg border border-navy-700 bg-navy-900 py-1 shadow-2xl shadow-black/40"
            >
              {shownResults.length === 0 ? (
                <li className="px-4 py-3 text-sm text-ink-muted" role="option" aria-selected="false" aria-disabled="true">
                  {loading ? 'Searching…' : 'No matching NSE, BSE or US stocks. Try the ticker, e.g. TCS or MSFT.'}
                </li>
              ) : (
                shownResults.map((r, i) => (
                  <li
                    key={r.symbol}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      go(r);
                    }}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      'flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5',
                      i === active ? 'bg-navy-800' : 'hover:bg-navy-800',
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-white">{r.name}</span>
                      <span className="text-xs text-ink-subtle">{r.symbol.replace(/\.(NS|BO)$/, '')}</span>
                    </span>
                    <span className="shrink-0 rounded bg-navy-700/70 px-2 py-0.5 text-[11px] font-semibold text-ink-muted">{r.exchange}</span>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>
        <button
          type="submit"
          className="h-12 rounded-lg bg-sea px-6 font-semibold text-navy-950 transition-colors hover:bg-sea-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea-light"
        >
          Analyse
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}
