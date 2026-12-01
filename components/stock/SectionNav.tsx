'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Sticky in-page navigation for long reports. Highlights the section
 * currently on screen; links scroll smoothly (Lenis handles anchors).
 */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-120px 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Report sections" className="sticky top-16 z-30 border-b border-navy-700/60 bg-navy-950/85 backdrop-blur-xl">
      <ul className="container flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? 'true' : undefined}
              className={cn(
                'block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors',
                active === i.id ? 'bg-sea/15 text-sea-light' : 'text-ink-muted hover:text-white',
              )}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
