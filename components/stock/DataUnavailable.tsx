'use client';

import { ButtonLink } from '@/components/ui/Button';

export function DataUnavailable({ reset }: { reset: () => void }) {
  return (
    <section className="container flex flex-col items-center py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">Data temporarily unavailable</p>
      <h1 className="mt-3 text-3xl font-bold text-white">We couldn’t load market data right now</h1>
      <p className="mt-4 max-w-md text-ink-muted">
        Our data provider didn’t respond. We never show estimated or made-up figures, so please try again in a minute.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button onClick={reset} className="h-11 rounded-lg bg-sea px-5 text-sm font-semibold text-navy-950 hover:bg-sea-dark">
          Try again
        </button>
        <ButtonLink href="/learn" variant="secondary">
          Read the learning guides
        </ButtonLink>
      </div>
    </section>
  );
}
