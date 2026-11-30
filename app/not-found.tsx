import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Page Not Found', // Next.js adds noindex to 404 responses automatically
};

export default function NotFound() {
  return (
    <section className="container flex flex-col items-center py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-sea-light">404</p>
      <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">This page doesn’t exist</h1>
      <p className="mt-4 max-w-md text-ink-muted">
        The link may be old or mistyped. Try one of our free tools or the learning guides instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go to homepage</ButtonLink>
        <ButtonLink href="/fundamental-analysis" variant="secondary">
          Analyse a stock
        </ButtonLink>
        <ButtonLink href="/learn" variant="secondary">
          Learn the basics
        </ButtonLink>
      </div>
    </section>
  );
}
