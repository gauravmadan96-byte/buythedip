'use client';

import { useId, useRef, useState } from 'react';
import { curriculumTracks, modules } from '@/lib/content/academy';
import { cn } from '@/lib/utils';
import { CheckIcon } from '../Icons';

/** Curriculum grouped into tracks (tabs); each module opens to show its topics. */
export function CurriculumTabs() {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = curriculumTracks.length;
    const next = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const track = curriculumTracks[active];

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-[260px_1fr]">
      <div role="tablist" aria-label="Curriculum tracks" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {curriculumTracks.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${id}-panel`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              'flex shrink-0 items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-semibold transition-all duration-300',
              active === i ? 'bg-navy-glow text-white shadow-[0_18px_40px_-24px_rgba(16,28,44,.7)]' : 'border border-line bg-white text-navy hover:border-navy/25',
            )}
          >
            <span>{t.label}</span>
            <span className={cn('rounded-lg px-2 py-0.5 text-xs font-bold', active === i ? 'bg-[linear-gradient(135deg,#F0D08C,#D6A84F)] text-navy' : 'bg-soft text-navy/60')}>
              {t.modules.length} {t.modules.length === 1 ? 'module' : 'modules'}
            </span>
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="space-y-3">
        {track.modules.map((mi, k) => {
          const m = modules[mi];
          return (
            <details key={`${active}-${mi}`} open={k === 0} className="faq group animate-pop-in rounded-block border border-line bg-white open:border-gold/50 motion-reduce:animate-none" style={{ animationDelay: `${k * 80}ms` }}>
              <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-4 p-5 marker:hidden sm:gap-6 sm:p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-lg font-bold text-gold transition-colors group-open:bg-[linear-gradient(135deg,#F0D08C,#D6A84F)] group-open:text-navy">
                  {String(mi + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-lg font-bold tracking-tight text-navy sm:text-xl">{m.title}</span>
                  <span className="mt-1 hidden max-w-2xl text-[15px] leading-relaxed text-navy/60 sm:block">{m.desc}</span>
                </span>
                <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-navy" />
                  <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-navy transition-transform duration-300 group-open:rotate-90" />
                </span>
              </summary>
              <div className="px-5 pb-6 sm:pl-[6.5rem] sm:pr-6">
                <p className="mb-4 text-[15px] leading-relaxed text-navy/60 sm:hidden">{m.desc}</p>
                <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {m.topics.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[15px] text-navy/80">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sea-deep" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
