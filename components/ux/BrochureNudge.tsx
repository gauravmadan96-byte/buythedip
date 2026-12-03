'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { BrochureDownload } from '../academy/BrochureDownload';
import { CloseIcon } from '../Icons';

const KEY = 'btd-brochure-nudge';

/** A small glass card that slides in once, after the visitor has read most of the page. */
export function BrochureNudge() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (pathname !== '/' && pathname !== '/courses') return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* storage unavailable: still show once per page view */
    }
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0 && window.scrollY / h > 0.45) {
        setShow(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const close = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
  };

  if (dismissed || (pathname !== '/' && pathname !== '/courses')) return null;
  return (
    <aside
      aria-label="Download the course brochure"
      className={cn(
        'glass-strong fixed bottom-[92px] left-3 right-16 z-40 rounded-2xl bg-[#0B1520]/85 p-4 transition-all duration-500 sm:bottom-6 sm:left-6 sm:right-auto sm:w-[340px]',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
      )}
    >
      <button type="button" onClick={close} className="absolute right-2 top-2 rounded-full p-1.5 text-ink-subtle hover:bg-white/10 hover:text-white" aria-label="Dismiss">
        <CloseIcon className="h-4 w-4" />
      </button>
      <p className="pr-6 font-bold text-white">Get the full course brochure</p>
      <p className="mt-1 text-sm text-ink-muted">Modules, format and batch details in one PDF.</p>
      <BrochureDownload variant="gold" label="Download brochure" className="mt-3 h-10 w-full rounded-xl text-sm" />
    </aside>
  );
}
