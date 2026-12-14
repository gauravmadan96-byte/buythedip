import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { PositionSizeCalculator } from '@/components/tools/PositionSizeCalculator';
import { WhatsAppButton } from '@/components/WhatsAppWidget';
import { staticPages } from '@/lib/content/pages';
import { buildMetadata } from '@/lib/seo';

const page = staticPages.positionSize;
export const metadata = buildMetadata({ ...page, index: page.indexable });

export default function PositionSizePage() {
  return (
    <PageShell
      title="Position Size & Risk Calculator"
      description={page.description}
      path={page.path}
      crumbs={[
        { name: 'Home', path: '/' },
        { name: 'Position Size Calculator', path: page.path },
      ]}
      intro="Find out how many shares to buy so that, if your stop-loss hits, you lose only the amount you planned. This is the first rule we teach in our risk management module."
    >
      <div className="container py-12">
        <PositionSizeCalculator />

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <section aria-labelledby="how-heading" className="max-w-prose">
            <h2 id="how-heading" className="font-display text-2xl font-bold text-white">
              How the calculation works
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-ink-muted">
              <li>Risk budget = capital × risk % (₹1,00,000 × 1% = ₹1,000).</li>
              <li>Risk per share = the gap between your entry and your stop-loss (₹500 − ₹485 = ₹15).</li>
              <li>Quantity = risk budget ÷ risk per share (₹1,000 ÷ ₹15 = 66 shares).</li>
            </ol>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Sizing every trade this way means a losing streak costs you a small, known amount each time, instead of wiping out weeks of
              gains in one bad trade.
            </p>
          </section>
          <aside className="card self-start p-6">
            <p className="font-display text-xl font-semibold text-white">Learn the full risk management system</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Position sizing is one part of Module 4. In the mentorship program, Ritesh sir reviews your stop-losses and sizing on real trades.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/courses#enrol" className="inline-flex h-11 items-center rounded-full bg-sea px-5 text-sm font-semibold text-navy-950 hover:bg-sea-dark">
                Book Your Free Counselling Session
              </Link>
              <WhatsAppButton message="Hi, I used the position size calculator and want to learn risk management." label="WhatsApp us" className="rounded-full" />
            </div>
          </aside>
        </div>
        <p className="mt-10 text-xs text-ink-subtle">For education only. This calculator does not recommend any trade or security.</p>
      </div>
    </PageShell>
  );
}
