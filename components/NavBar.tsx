'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { mainNav, whatsappLink } from '@/lib/site';
import { cn } from '@/lib/utils';
import { openCommandPalette } from './CommandPalette';
import { ArrowRightIcon, CloseIcon, MenuIcon, SearchIcon } from './Icons';
import { Logo } from './Logo';
import { ButtonLink } from './ui/Button';

/** Floating glass pill navigation; on phones it opens a full-screen glass sheet. */
export function NavBar() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so it closes itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    if (open) window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === '/fundamental-analysis' && (pathname.startsWith('/technical-analysis') || pathname === '/position-size-calculator'));

  const wa = whatsappLink('Hi, I want to know about the Buuy The Dip trading course and the next batch.') ?? '/contact#enquire';

  return (
    <header className="sticky top-0 z-40 px-3 pt-2 sm:px-4 sm:pt-3">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center gap-4 rounded-2xl pl-3 pr-2 transition-all duration-500 sm:h-16 sm:pl-4',
          scrolled || open
            ? 'border border-white/[0.12] bg-[#0B1520]/[0.88] shadow-[0_20px_50px_-24px_rgba(0,0,0,.85),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-2xl backdrop-saturate-150'
            : 'border border-white/[0.06] bg-white/[0.03] backdrop-blur-md',
        )}
      >
        <Logo />

        <ul className="ml-2 hidden items-center gap-0.5 rounded-xl bg-white/[0.04] p-1 lg:flex">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'relative block rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all duration-300',
                  isActive(item.href)
                    ? 'bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.12)]'
                    : 'text-ink-muted hover:bg-white/[0.05] hover:text-white',
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="btn-glass flex h-10 items-center gap-2.5 rounded-xl px-3 text-sm text-ink-muted hover:text-white"
            aria-label="Search stocks (Ctrl+K)"
          >
            <SearchIcon className="h-4 w-4" />
            <span className="hidden xl:inline">Search stocks</span>
            <kbd className="hidden rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[11px] text-ink-subtle md:inline">⌘K</kbd>
          </button>
          <ButtonLink href="/#enrol" size="sm" className="hidden h-10 rounded-xl px-5 lg:inline-flex">
            Free Counselling
          </ButtonLink>
          <button
            type="button"
            className="btn-glass inline-flex h-10 w-10 items-center justify-center rounded-xl lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <>
          <div aria-hidden="true" className="fixed inset-0 -z-10 animate-fade-in bg-[#060C14]/70 backdrop-blur-sm lg:hidden" onClick={() => setOpenOn(null)} />
          <div id="mobile-menu" data-lenis-prevent className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto px-3 pb-24 sm:top-20 lg:hidden">
            <div className="animate-pop-in rounded-3xl border border-white/[0.12] bg-[#0B1520]/[0.96] p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,.9),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-2xl motion-reduce:animate-none">
              <ul className="flex flex-col">
                {mainNav.map((item, i) => (
                  <li key={item.href} className="animate-pop-in motion-reduce:animate-none" style={{ animationDelay: `${i * 40}ms` }}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-4 text-xl font-semibold transition-colors',
                        isActive(item.href) ? 'bg-white/[0.08] text-gold-light' : 'text-white active:bg-white/[0.06]',
                      )}
                    >
                      {item.label}
                      <ArrowRightIcon className="h-5 w-5 text-ink-subtle" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-3">
                <a
                  href={wa}
                  target={wa.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="btn-glass flex h-12 items-center justify-center rounded-2xl text-sm font-semibold"
                >
                  WhatsApp us
                </a>
                <a href="/api/brochure" className="btn-glass flex h-12 items-center justify-center rounded-2xl text-sm font-semibold">
                  Brochure
                </a>
                <ButtonLink href="/#enrol" size="lg" className="col-span-2 h-14 w-full rounded-2xl">
                  Apply Now for Free Counselling Session
                </ButtonLink>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
