'use client';

import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';
import { whatsappLink, whatsappMessageFor } from '@/lib/site';
import { ChatIcon } from '../Icons';

/** Sticky enrol bar on phones: WhatsApp + free demo, always one tap away. */
export function MobileCtaBar() {
  const pathname = usePathname() || '/';
  const wa = whatsappLink(whatsappMessageFor(pathname)) ?? '/contact#enquire';
  const demo = pathname === '/' || pathname === '/courses' || pathname === '/about' ? '#enrol' : '/courses#enrol';
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-700 bg-navy-950/95 px-3 pt-3 backdrop-blur sm:hidden" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <a
          href={wa}
          target={wa.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          onClick={() => track({ event: 'whatsapp_click', page: pathname })}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 font-semibold text-navy-950"
          aria-label="Chat with us on WhatsApp"
        >
          <ChatIcon className="h-5 w-5" />
          WhatsApp
        </a>
        <a href={demo} className="btn-gradient inline-flex h-12 items-center justify-center rounded-full bg-sea font-semibold text-navy-950">
          Book free demo
        </a>
      </div>
    </div>
  );
}
