/**
 * Number formatting for financial data. Indian stocks use lakh/crore
 * grouping and "Cr"; others use K/M/B/T. Missing values render as "—".
 */

export const NA = '—';

const SYMBOLS: Record<string, string> = { INR: '₹', USD: '$', EUR: '€', GBP: '£', JPY: '¥' };

export function currencySymbol(currency: string, ascii = false): string {
  if (ascii) return currency === 'INR' ? 'Rs. ' : currency === 'USD' ? '$' : `${currency} `;
  return SYMBOLS[currency] ?? `${currency} `;
}

function locale(currency: string) {
  return currency === 'INR' ? 'en-IN' : 'en-US';
}

export function formatPrice(n: number | null | undefined, currency: string, ascii = false): string {
  if (n == null || !Number.isFinite(n)) return NA;
  return (
    currencySymbol(currency, ascii) +
    n.toLocaleString(locale(currency), { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  );
}

/** Large amounts: ₹10,57,219 Cr · $478.8B */
export function formatLarge(n: number | null | undefined, currency: string, ascii = false): string {
  if (n == null || !Number.isFinite(n)) return NA;
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  const sym = currencySymbol(currency, ascii);
  if (currency === 'INR') {
    if (abs >= 1e7) {
      const cr = abs / 1e7;
      return `${sign}${sym}${cr.toLocaleString('en-IN', { maximumFractionDigits: cr >= 100 ? 0 : 2 })} Cr`;
    }
    if (abs >= 1e5) return `${sign}${sym}${(abs / 1e5).toLocaleString('en-IN', { maximumFractionDigits: 2 })} L`;
    return `${sign}${sym}${abs.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  }
  const units: [number, string][] = [
    [1e12, 'T'],
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ];
  for (const [v, u] of units) {
    if (abs >= v) return `${sign}${sym}${(abs / v).toFixed(abs / v >= 100 ? 0 : abs / v >= 10 ? 1 : 2)}${u}`;
  }
  return `${sign}${sym}${abs.toFixed(0)}`;
}

/** Fraction → percent: 0.1834 → "18.3%" */
export function formatPct(fraction: number | null | undefined, digits = 1, signed = false): string {
  if (fraction == null || !Number.isFinite(fraction)) return NA;
  const v = fraction * 100;
  return `${signed && v > 0 ? '+' : ''}${v.toFixed(digits)}%`;
}

export function formatRatio(n: number | null | undefined, digits = 2, suffix = ''): string {
  if (n == null || !Number.isFinite(n)) return NA;
  return `${n.toFixed(digits)}${suffix}`;
}

export function formatNumber(n: number | null | undefined, currency = 'USD'): string {
  if (n == null || !Number.isFinite(n)) return NA;
  if (currency === 'INR' && Math.abs(n) >= 1e7) return `${(n / 1e7).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Cr`;
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (abs >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
  if (abs >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return n.toFixed(0);
}

export function formatDate(iso: string | null | undefined, withTime = false): string {
  if (!iso) return NA;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return NA;
  return d.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(withTime && { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata', timeZoneName: 'short' }),
  });
}

/** "FY25" style label from a fiscal year-end date. */
export function fiscalLabel(iso: string): string {
  const d = new Date(iso);
  // Indian FY ends in March → FY named by the ending year. Same rule works for US.
  return `FY${String(d.getUTCFullYear()).slice(2)}`;
}
