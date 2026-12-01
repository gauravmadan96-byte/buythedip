/** Indices shown in the ticker tape (indices only, no individual stocks). */
export const INDICES = [
  { symbol: '^NSEI', label: 'Nifty 50' },
  { symbol: '^BSESN', label: 'Sensex' },
  { symbol: '^NSEBANK', label: 'Nifty Bank' },
  { symbol: '^GSPC', label: 'S&P 500' },
  { symbol: '^IXIC', label: 'Nasdaq' },
  { symbol: '^CNXIT', label: 'Nifty IT' },
  { symbol: '^NSEMDCP50', label: 'Nifty Midcap 50' },
] as const;

export const HERO_INDEX = { symbol: '^NSEI', label: 'Nifty 50' } as const;
