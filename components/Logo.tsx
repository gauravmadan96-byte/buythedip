import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';

/** Bull-and-bear mark on a white tile, with the academy wordmark. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 font-bold text-white ${className}`} aria-label={`${site.name} Trading & Investing Academy home`}>
      <Image src="/images/logo-mark.png" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-xl" priority />
      <span className="flex flex-col leading-none">
        <span className="text-gradient-gold whitespace-nowrap text-[1.2rem] font-extrabold tracking-tight sm:text-[1.35rem]">Buuy The Dip</span>
        <span className="mt-1 whitespace-nowrap text-[10.5px] font-medium tracking-wide text-ink-muted sm:text-[11px]">Trading &amp; Investing Academy</span>
      </span>
    </Link>
  );
}

/** The full round logo badge, for the footer and about page. */
export function LogoBadge({ size = 112, className = '' }: { size?: number; className?: string }) {
  return <Image src="/images/logo-badge.png" alt={`${site.name} Trading & Investing Academy logo`} width={size} height={size} className={className} />;
}
