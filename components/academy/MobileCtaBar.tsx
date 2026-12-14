'use client';

import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';
import { whatsappLink, whatsappMessageFor } from '@/lib/site';
import { ChatIcon } from '../Icons';

/** Sticky bar on phones: WhatsApp + free counselling, always one tap away. */
export function MobileCtaBar() {
  const pathname = usePathname() || '/';
  const wa = whatsappLink(whatsappMessageFor(pathname)) ?? '/contact#enquire';
  const demo = pathname === '/' || pathname === '/courses' || pathname === '/about' ? '#enrol' : '/courses#enrol';
  return (
    <div className="fixed inset-x-2 bottom-2 z-50 rounded-[1.4rem] border border-white/[0.12] bg-[#0B1520]/75 px-2 pt-2 shadow-[0_20px_40px_-12px_rgba(0,0,0,.8)] backdrop-blur-xl sm:hidden" style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}>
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
        <a href={demo} className="btn-gold inline-flex h-12 items-center justify-center rounded-full font-semibold">
          Free Counselling
        </a>
      </div>
    </div>
  );
}
