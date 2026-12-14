'use client';

import { useEffect, useState } from 'react';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { CloseIcon } from '../Icons';
import { LeadForm } from '../leads/LeadForm';

/**
 * "Download brochure" button. Opens a short form (name, mobile, email);
 * on success the brochure downloads and the lead is saved like any other.
 */
export function BrochureDownload({ className, variant = 'outline', label = 'Download brochure' }: { className?: string; variant?: 'outline' | 'gold' | 'light'; label?: string }) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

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

  const styles = {
    outline: 'border border-gold/60 text-gold-light hover:bg-gold/10',
    gold: 'bg-gold text-navy-950 hover:bg-gold-light',
    light: 'border border-navy/20 text-navy hover:bg-navy-850/5',
  }[variant];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn('inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors', styles, className)}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14" />
        </svg>
        {label}
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setOpen(false)} data-lenis-prevent>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="brochure-title"
            className="relative max-h-[92dvh] w-full max-w-lg animate-pop-in overflow-y-auto rounded-t-3xl border border-navy-700 bg-navy-850 p-6 shadow-2xl motion-reduce:animate-none sm:rounded-3xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full p-2 text-ink-muted hover:bg-navy-800 hover:text-white" aria-label="Close">
              <CloseIcon className="h-5 w-5" />
            </button>
            {url ? (
              <div role="status" className="py-4 text-center">
                <p id="brochure-title" className="font-display text-2xl font-bold text-white">
                  Your brochure is ready
                </p>
                <p className="mt-2 text-sm text-ink-muted">Our team will also reach out to book your free counselling sessions.</p>
                <a
                  href={url}
                  download
                  onClick={() => track({ event: 'brochure_download', source: 'download_button' })}
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-sea px-6 font-semibold text-navy-950 hover:bg-sea-dark"
                >
                  Download the PDF
                </a>
              </div>
            ) : (
              <>
                <p id="brochure-title" className="pr-8 font-display text-2xl font-bold text-white">
                  Get the course brochure
                </p>
                <p className="mt-2 text-sm text-ink-muted">Modules, the four-month journey and what is included, in one PDF.</p>
                <div className="mt-6">
                  <LeadForm
                    form="brochure"
                    submitLabel="Get the brochure"
                    onSuccess={(r) => {
                      if (r.downloadUrl) {
                        setUrl(r.downloadUrl);
                        // Start the download straight away; the button stays as a fallback.
                        const a = document.createElement('a');
                        a.href = r.downloadUrl;
                        a.download = '';
                        a.click();
                      }
                    }}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
