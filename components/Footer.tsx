import Link from 'next/link';
import { learnTopics } from '@/lib/content/learn';
import { site } from '@/lib/site';
import { Logo } from './Logo';

const toolLinks = [
  { label: 'Fundamental Analysis', href: '/fundamental-analysis' },
  { label: 'Technical Analysis', href: '/technical-analysis' },
];

const companyLinks = [
  { label: 'Start here', href: '/start-here' },
  { label: 'हिंदी में पढ़ें', href: '/hi/start-here' },
  { label: 'Offline Classes', href: '/offline-stock-market-classes' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-700/60 bg-navy-900">
      <div className="container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            Helping first-time investors understand what they own, with free plain-language analysis and practical education. No tips, ever.
          </p>
        </div>

        <FooterColumn title="Free Tools" links={toolLinks} />
        <FooterColumn
          title="Learn"
          links={[
            { label: 'All Guides', href: '/learn' },
            ...learnTopics.slice(0, 4).map((t) => ({ label: t.title.replace(/ for Beginners| Explained/, ''), href: `/learn/${t.slug}` })),
          ]}
        />
        <FooterColumn title="Company" links={companyLinks} />
      </div>

      <div className="border-t border-navy-700/60">
        <div className="container space-y-3 py-6 text-xs leading-relaxed text-ink-subtle">
          <p>
            <strong className="font-semibold text-ink-muted">Disclaimer:</strong> {site.name} provides stock analysis tools and
            content for educational and informational purposes only. Nothing on this website is investment advice or a
            recommendation to buy, sell or hold any security. Market data may be delayed and can contain errors. Investing in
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
