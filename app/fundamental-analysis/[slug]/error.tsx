'use client';

import { DataUnavailable } from '@/components/stock/DataUnavailable';

/** Shown when the market data provider is unavailable. Not cached, so the next visit retries. */
export default function StockError({ reset }: { error: Error; reset: () => void }) {
  return <DataUnavailable reset={reset} />;
}
