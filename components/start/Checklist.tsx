'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Self-check before a first investment. Progress is kept in this
 * browser only (localStorage) so people can come back to it.
 */
export function Checklist({
  items,
  storageKey,
  doneText,
  progress,
  resetLabel,
}: {
  items: string[];
  storageKey: string;
  doneText: string;
  progress: string[]; // pre-rendered "x of y done" labels, index = count
  resetLabel: string;
}) {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only available after hydration
      if (Array.isArray(saved) && saved.length === items.length) setChecked(saved.map(Boolean));
    } catch {
      /* storage unavailable */
    }
  }, [storageKey, items.length]);

  const update = (next: boolean[]) => {
    setChecked(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const done = checked.filter(Boolean).length;
  const all = done === items.length;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-white" aria-live="polite">
          {progress[done]}
        </span>
        {done > 0 && (
          <button type="button" onClick={() => update(items.map(() => false))} className="text-ink-subtle underline-offset-4 hover:text-white hover:underline">
            {resetLabel}
          </button>
        )}
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-navy-800">
        <div className="h-full rounded-full bg-sea-light transition-[width] duration-500 ease-out" style={{ width: `${(done / items.length) * 100}%` }} />
      </div>
      <ul className="mt-6 space-y-2">
        {items.map((item, i) => (
          <li key={item}>
            <label
              className={cn(
                'flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition-colors',
                checked[i] ? 'border-sea/40 bg-sea/10' : 'border-navy-700/70 bg-navy-950/40 hover:border-navy-700',
              )}
            >
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={(e) => update(checked.map((c, j) => (j === i ? e.target.checked : c)))}
                className="mt-0.5 h-5 w-5 shrink-0 rounded accent-sea"
              />
              <span className={cn('leading-snug', checked[i] ? 'text-white' : 'text-ink-muted')}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      {all && (
        <p role="status" className="mt-5 animate-pop-in rounded-xl border border-sea/40 bg-sea/10 px-4 py-3 text-sea-light motion-reduce:animate-none">
          {doneText}
        </p>
      )}
    </div>
  );
}
