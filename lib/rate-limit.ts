import 'server-only';

/**
 * Basic in-memory sliding-window rate limiter. Each serverless instance
 * keeps its own counters, so this is "basic protection", not a hard
 * global limit. For stricter limits, swap in Upstash Redis or Vercel KV.
 */
const buckets = new Map<string, number[]>();

export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - hits[0])) / 1000) };
  }
  hits.push(now);
  buckets.set(key, hits);
  // occasional cleanup so the map can't grow forever
  if (buckets.size > 5000) for (const [k, v] of buckets) if (v.every((t) => now - t >= windowMs)) buckets.delete(k);
  return { ok: true, retryAfter: 0 };
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd?.split(',')[0] || req.headers.get('x-real-ip') || 'unknown').trim();
}

export function jsonError(message: string, status: number, extra: Record<string, unknown> = {}, headers?: HeadersInit) {
  return Response.json({ ok: false, error: message, ...extra }, { status, headers });
}
