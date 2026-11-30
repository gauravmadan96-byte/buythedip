import Link from 'next/link';
import { site } from '@/lib/site';

/** Wordmark with a "dip and recover" line mark. Replace with the real logo when ready. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 font-bold text-white ${className}`} aria-label={`${site.name} home`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#1b9c6b" />
        <path d="M6 11l6 10 4-4 10-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 8h5v5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-lg tracking-tight">
        Buy<span className="text-sea-light">The</span>Dip
      </span>
    </Link>
  );
}
