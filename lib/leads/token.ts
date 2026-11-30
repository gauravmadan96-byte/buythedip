import 'server-only';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

/**
 * Signed, expiring download links for PDF reports, so a report can only
 * be downloaded after the lead form is submitted.
 */

const TTL_MS = 24 * 60 * 60 * 1000;

let devSecret: string | null = null;
function secret(): string {
  const s = process.env.REPORT_TOKEN_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === 'production') {
    console.error('[report] REPORT_TOKEN_SECRET is not set. Using a per-instance secret; download links may fail across instances.');
  }
  devSecret ??= randomBytes(32).toString('hex');
  return devSecret;
}

function sign(payload: string) {
  return createHmac('sha256', secret()).update(payload).digest('base64url');
}

export function createDownloadToken(leadId: string, symbol: string) {
  const exp = Date.now() + TTL_MS;
  const sig = sign(`${leadId}|${symbol}|${exp}`);
  return { leadId, exp, sig };
}

export function verifyDownloadToken(leadId: string, symbol: string, exp: number, sig: string): boolean {
  if (!leadId || !sig || !Number.isFinite(exp) || exp < Date.now()) return false;
  const expected = Buffer.from(sign(`${leadId}|${symbol}|${exp}`));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export function newLeadId(): string {
  const ymd = istDate().replace(/-/g, '');
  return `BTD-${ymd}-${randomBytes(4).toString('hex').toUpperCase()}`;
}

/** Today's date in India (YYYY-MM-DD). */
export function istDate(d = new Date()): string {
  return new Date(d.getTime() + 330 * 60_000).toISOString().slice(0, 10);
}
