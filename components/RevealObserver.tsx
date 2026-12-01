'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Fades [data-reveal] elements in as they enter the viewport.
 * Children of [data-reveal-stagger] get increasing delays.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      root.classList.remove('reveal-ready');
      return;
    }
    document.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
      Array.from(group.children).forEach((child, i) => {
        const el = child as HTMLElement;
        el.setAttribute('data-reveal', '');
        el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 80}ms`);
      });
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
