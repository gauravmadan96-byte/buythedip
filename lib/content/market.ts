/** Symbols shown in the live ticker tape and market overview. */
export const INDICES = [
  { symbol: '^NSEI', label: 'Nifty 50' },
  { symbol: '^BSESN', label: 'Sensex' },
  { symbol: '^NSEBANK', label: 'Nifty Bank' },
  { symbol: '^GSPC', label: 'S&P 500' },
  { symbol: '^IXIC', label: 'Nasdaq' },
] as const;

export const HERO_INDEX = { symbol: '^NSEI', label: 'Nifty 50' } as const;
