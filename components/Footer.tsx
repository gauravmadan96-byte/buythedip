import Link from 'next/link';
import { site } from '@/lib/site';
import { LogoBadge } from './Logo';

const toolLinks = [
  { label: 'Fundamental Analysis', href: '/fundamental-analysis' },
  { label: 'Technical Analysis', href: '/technical-analysis' },
  { label: 'Position Size Calculator', href: '/position-size-calculator' },
];

const academyLinks = [
  { label: 'Mentorship program', href: '/courses' },
  { label: 'About Ritesh sir', href: '/about' },
  { label: 'Book a free demo', href: '/courses#enrol' },
  { label: 'Download brochure', href: '/api/brochure' },
  { label: 'Blog', href: '/learn' },
];

const companyLinks = [
  { label: 'Start here', href: '/start-here' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-glow border-t border-navy-700/60">
      <div className="container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <LogoBadge size={104} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            A trading and investing academy led by Ritesh Agarwal, NISM-certified mentor. Structured, practical mentorship to help you trade with discipline. No tips, ever.
          </p>
        </div>

        <FooterColumn title="Academy" links={academyLinks} />
        <FooterColumn title="Free tools" links={toolLinks} />
        <FooterColumn title="Company" links={companyLinks} />
      </div>

      <div className="border-t border-navy-700/60">
        <div className="container space-y-3 py-6 text-xs leading-relaxed text-ink-subtle">
          <p>
            <strong className="font-semibold text-ink-muted">Disclaimer:</strong> {site.name} provides trading and investing education
            and analysis tools for educational purposes only. We do not give stock tips, buy/sell calls or investment advice, and
            we do not promise or guarantee returns. Nothing on this website is a recommendation to buy, sell or hold any security. Market data may be delayed and can contain errors. Investing in
            the stock market involves risk, including loss of capital. Please do your own research or consult a registered
            investment adviser before making investment decisions.
          </p>
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-ink-muted transition-colors hover:text-sea-light">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
