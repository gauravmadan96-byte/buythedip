'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { CloseIcon } from '../Icons';
import { LeadForm } from './LeadForm';

/**
 * "Download Complete Research Report" button + modal lead form.
 * After a successful submission the PDF download starts automatically,
 * with a manual link as a fallback.
 */
export function ReportDownload({ symbol, companyName, className = '' }: { symbol: string; companyName: string; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    const d = dialogRef.current;
    const onClose = () => {
      setDownloadUrl(null);
      setFormKey((k) => k + 1); // fresh form (new idempotency key) next time
    };
    d?.addEventListener('close', onClose);
    return () => d?.removeEventListener('close', onClose);
  }, []);

  function open() {
    track({ event: 'pdf_download_click', ticker: symbol });
    dialogRef.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={`inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-sea px-6 font-semibold text-navy-950 transition-colors hover:bg-sea-dark ${className}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
        Download Complete Research Report
      </button>

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-labelledby="report-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-navy-700 bg-navy-850 p-0 text-white shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-pop-in"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close(); // click on backdrop
        }}
      >
        <div className="max-h-[90vh] overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="report-dialog-title" className="text-xl font-bold">
                {downloadUrl ? 'Your report is ready' : 'Get the complete research report'}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">{companyName}: full PDF with 5-year financials, score breakdown, technical snapshot and metric explanations.</p>
            </div>
            <button type="button" onClick={() => dialogRef.current?.close()} className="rounded-md p-1 text-ink-muted hover:bg-navy-800 hover:text-white" aria-label="Close">
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6">
            {downloadUrl ? (
              <div className="space-y-4" role="status">
                <p className="text-sm text-ink-muted">Your download should start automatically. If it doesn’t, use the button below. The link is valid for 24 hours.</p>
                <a href={downloadUrl} className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-sea font-semibold text-navy-950 hover:bg-sea-dark">
                  Download PDF
                </a>
              </div>
            ) : (
              <LeadForm
                key={formKey}
                form="report"
                stock={symbol}
                defaultInterest="Fundamental Analysis"
                submitLabel="Get my free report"
                onSuccess={({ downloadUrl }) => {
                  if (!downloadUrl) return;
                  setDownloadUrl(downloadUrl);
                  window.location.assign(downloadUrl); // attachment → starts download, page stays
                }}
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
