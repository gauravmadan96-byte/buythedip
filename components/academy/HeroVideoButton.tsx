'use client';

import { useEffect, useState } from 'react';
import { heroVideo } from '@/lib/content/academy';
import { CloseIcon } from '../Icons';
import { InstagramReel } from './InstagramReel';

/** "Watch Ritesh sir in action" button that opens the reel in a modal. */
export function HeroVideoButton() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);
  if (!heroVideo.instagramId) return null;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group inline-flex items-center gap-3 text-sm font-semibold text-white">
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#FF3A3D,#FF0307)] shadow-[0_10px_30px_-10px_rgba(255,3,7,.8)] transition-transform group-hover:scale-105">
          <span className="absolute inset-0 animate-ping rounded-full bg-down/40 motion-reduce:hidden" aria-hidden="true" />
          <svg viewBox="0 0 24 24" className="relative ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        Watch {heroVideo.title.toLowerCase().startsWith('ritesh') ? heroVideo.title : 'the video'}
      </button>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setOpen(false)} data-lenis-prevent>
          <div role="dialog" aria-modal="true" aria-label={heroVideo.title} className="relative w-full max-w-[400px] animate-pop-in" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setOpen(false)} className="absolute -top-12 right-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close video">
              <CloseIcon className="h-5 w-5" />
            </button>
            <InstagramReel id={heroVideo.instagramId} title={heroVideo.title} className="h-[min(78dvh,720px)] w-full" />
          </div>
        </div>
      )}
    </>
  );
}
