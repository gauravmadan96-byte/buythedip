'use client';

import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';
import { whatsappLink, whatsappMessageFor } from '@/lib/site';
import { ChatIcon } from './Icons';

/**
 * Floating WhatsApp button on every page, with a page-specific
 * pre-filled message. Until NEXT_PUBLIC_WHATSAPP_NUMBER is set it opens
 * the contact page, so the button is always there.
 */
export function WhatsAppWidget() {
  const pathname = usePathname() || '/';
  const href = whatsappLink(whatsappMessageFor(pathname)) ?? '/contact#enquire';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track({ event: 'whatsapp_click', page: pathname })}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-50 hidden items-center sm:inline-flex gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-6 sm:right-6 sm:px-5"
      style={{ paddingBottom: 'max(0.875rem, env(safe-area-inset-bottom))' }}
    >
      <ChatIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp us</span>
    </a>
  );
}

/** Inline WhatsApp CTA button for page sections. */
export function WhatsAppButton({ message, label = 'Chat on WhatsApp', className = '' }: { message: string; label?: string; className?: string }) {
  const pathname = usePathname() || '/';
  const href = whatsappLink(message) ?? '/contact#enquire';
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track({ event: 'whatsapp_click', page: pathname })}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 text-sm font-semibold text-navy-950 transition-colors hover:bg-[#20bd5a] ${className}`}
    >
      <ChatIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

/** Plain text link to WhatsApp with a pre-filled message. */
export function WhatsAppLink({ message, className, children }: { message: string; className?: string; children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const href = whatsappLink(message) ?? '/contact#enquire';
  return (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" onClick={() => track({ event: 'whatsapp_click', page: pathname })} className={className}>
      {children}
    </a>
  );
}
