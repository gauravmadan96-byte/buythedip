import { describe, expect, it } from 'vitest';
import { stockSlug, symbolCandidates } from '@/lib/market/symbols';

describe('stock slugs', () => {
  it('builds SEO slugs', () => {
    expect(stockSlug('Apple Inc.', 'AAPL')).toBe('apple-aapl');
    expect(stockSlug('Reliance Industries Limited', 'RELIANCE.NS')).toBe('reliance-industries-reliance-ns');
    expect(stockSlug('Bajaj Auto Limited', 'BAJAJ-AUTO.NS')).toBe('bajaj-auto-bajaj-auto-ns');
  });
  it('recovers the symbol from a slug', () => {
    expect(symbolCandidates('apple-aapl')).toContain('AAPL');
    expect(symbolCandidates('reliance-industries-reliance-ns')[0]).toBe('RELIANCE.NS');
    expect(symbolCandidates('bajaj-auto-bajaj-auto-ns')).toContain('BAJAJ-AUTO.NS');
    expect(symbolCandidates('berkshire-hathaway-brk-b')).toContain('BRK-B');
  });
});
