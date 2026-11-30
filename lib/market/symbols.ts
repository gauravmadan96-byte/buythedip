/**
 * Stock URL slugs: "<company-name>-<ticker>", e.g.
 *   Apple Inc.                 AAPL         → apple-aapl
 *   Reliance Industries Ltd    RELIANCE.NS  → reliance-industries-reliance-ns
 *   Bajaj Auto Limited         BAJAJ-AUTO.NS→ bajaj-auto-bajaj-auto-ns
 * Pure functions — safe to use on server and client.
 */

const LEGAL_SUFFIX = /\b(incorporated|inc|limited|ltd|corporation|corp|plc|co|company|the)\b\.?/gi;

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, ' and ')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function symbolSlugPart(symbol: string): string {
  return slugify(symbol.replace(/\./g, '-'));
}

export function stockSlug(name: string, symbol: string): string {
  const namePart = slugify(name.replace(LEGAL_SUFFIX, ' ')) || 'stock';
  return `${namePart}-${symbolSlugPart(symbol)}`;
}

const EXCHANGE_SUFFIXES = ['ns', 'bo'];

/**
 * Possible provider symbols encoded at the end of a slug, most likely first.
 * The caller verifies each against the data provider.
 */
export function symbolCandidates(slug: string): string[] {
  const seg = slug.toLowerCase().split('-').filter(Boolean);
  if (seg.length === 0) return [];
  const out: string[] = [];
  const last = seg[seg.length - 1];

  if (EXCHANGE_SUFFIXES.includes(last) && seg.length >= 2) {
    // Indian listing: TICKER.NS, where the ticker itself may contain hyphens.
    for (let k = 1; k <= Math.min(3, seg.length - 1); k++) {
      const ticker = seg.slice(seg.length - 1 - k, seg.length - 1).join('-');
      out.push(`${ticker}.${last}`.toUpperCase());
    }
  } else {
    out.push(last.toUpperCase()); // AAPL
    if (seg.length >= 2 && last.length === 1) {
      out.push(`${seg[seg.length - 2]}-${last}`.toUpperCase()); // BRK-B
    }
  }
  // "M&M.NS" is slugged as "m-and-m-ns" — try the ampersand form too.
  for (const c of [...out]) if (c.includes('-AND-')) out.push(c.replace(/-AND-/g, '&'));
  return [...new Set(out)];
}

/** Quick validation for user-supplied symbols. */
export function isValidSymbol(s: string): boolean {
  return /^[A-Z0-9&^][A-Z0-9&.\-^]{0,19}$/.test(s);
}
