'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { mainNav } from '@/lib/site';
import { cn } from '@/lib/utils';
import { openCommandPalette } from './CommandPalette';
import { CloseIcon, MenuIcon, SearchIcon } from './Icons';
import { Logo } from './Logo';
import { ButtonLink } from './ui/Button';

export function NavBar() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so it closes itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) || (href === '/fundamental-analysis' && (pathname.startsWith('/technical-analysis') || pathname === '/position-size-calculator'));

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || open ? 'border-b border-navy-700/60 bg-navy-950/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent',
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <nav className="container flex h-16 items-center gap-6" aria-label="Main">
        <Logo />

        <ul className="ml-4 hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'relative rounded-full px-3.5 py-2 text-sm transition-colors',
                  isActive(item.href) ? 'bg-navy-800 text-white' : 'text-ink-muted hover:text-white',
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="group flex h-10 items-center gap-2.5 rounded-full border border-navy-700 bg-navy-900/60 pl-3.5 pr-2 text-sm text-ink-subtle transition-colors hover:border-sea/40 hover:text-white"
            aria-label="Search stocks (Ctrl+K)"
          >
            <SearchIcon className="h-4 w-4" />
            <span className="hidden xl:inline">Search stocks</span>
            <kbd className="hidden rounded-md border border-navy-700 bg-navy-950 px-1.5 py-0.5 text-[11px] text-ink-subtle md:inline">⌘K</kbd>
          </button>
          <ButtonLink href="/courses#enrol" size="sm" className="hidden rounded-full px-4 lg:inline-flex">
            Book free demo
          </ButtonLink>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-navy-800 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" data-lenis-prevent className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-navy-700/60 bg-navy-950 lg:hidden">
          <ul className="container flex flex-col py-6">
            {mainNav.map((item, i) => (
              <li key={item.href} className="animate-pop-in motion-reduce:animate-none" style={{ animationDelay: `${i * 40}ms` }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'block border-b border-navy-700/50 py-4 font-display text-2xl font-semibold',
                    isActive(item.href) ? 'text-sea-light' : 'text-white',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-8">
              <ButtonLink href="/courses#enrol" size="lg" className="w-full rounded-full">
                Book a free demo class
              </ButtonLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
