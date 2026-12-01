import { LEAD_SOURCE_LABEL, MIN_FILL_MS } from '@/lib/leads/constants';
import { appendLead, sheetsConfigured, type LeadRow } from '@/lib/leads/sheets';
import { createDownloadToken, newLeadId } from '@/lib/leads/token';
import { fieldErrors, leadSchema } from '@/lib/leads/validation';
import { clientIp, jsonError, rateLimit } from '@/lib/rate-limit';
import { brochure } from '@/lib/content/academy';

const brochureUrl = () => brochure.file ?? '/api/brochure';

/**
 * POST /api/leads: handles report-download, offline-enquiry and contact forms.
 * Validates input, applies spam checks, saves to Google Sheets and, for
 * report forms, returns a signed PDF download link.
 */

// Replays of the same submission (double clicks, retries) return the first response.
const recent = new Map<string, { at: number; body: unknown }>();
const IDEMPOTENCY_MS = 10 * 60 * 1000;

export async function POST(req: Request) {
  const ip = clientIp(req);
  const rl = rateLimit(`lead:${ip}`, 6, 10 * 60_000);
  if (!rl.ok) {
    return jsonError('Too many submissions. Please try again in a few minutes.', 429, {}, { 'Retry-After': String(rl.retryAfter) });
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return jsonError('Invalid request.', 400);
  }

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return jsonError('Please check the highlighted fields.', 422, { fields: fieldErrors(parsed.error) });
  }
  const d = parsed.data;

  // Idempotency
  const now = Date.now();
  for (const [k, v] of recent) if (now - v.at > IDEMPOTENCY_MS) recent.delete(k);
  const prior = recent.get(d.idempotencyKey);
  if (prior) return Response.json(prior.body);

  // Spam checks: honeypot filled or submitted implausibly fast.
  // Respond as if successful so bots get no signal, but store nothing.
  const isBot = d.website.length > 0 || now - d.renderedAt < MIN_FILL_MS || d.renderedAt > now + 60_000;
  const leadId = newLeadId();
  const token = d.form === 'report' && d.stock ? createDownloadToken(leadId, d.stock) : null;
  const body = {
    ok: true,
    leadId,
    ...(token && {
      downloadUrl: `/api/report/${encodeURIComponent(d.stock!)}?lid=${token.leadId}&exp=${token.exp}&sig=${token.sig}`,
    }),
    ...(d.form === 'brochure' && { downloadUrl: brochureUrl() }),
  };

  if (isBot) {
    console.warn('[leads] spam submission dropped', { ip, form: d.form });
    return Response.json(d.form === 'report' ? { ok: true, leadId } : body);
  }

  const row: LeadRow = {
    leadId,
    submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false }),
    name: d.name,
    mobile: d.mobile,
    email: d.email,
    stock: d.stock ?? '',
    leadSource: `${LEAD_SOURCE_LABEL[d.form]} · ${d.pagePath}`,
    interest: d.interest ?? (d.form === 'enquiry' ? 'Mentorship Program' : d.form === 'brochure' ? 'Brochure' : ''),
    downloadedReport: d.form === 'report' ? 'Yes' : 'No',
    utmSource: d.utmSource ?? '',
    utmCampaign: d.utmCampaign ?? '',
    status: 'New',
    message: [d.experience && `Experience: ${d.experience}`, d.message].filter(Boolean).join(' | '),
  };

  if (sheetsConfigured()) {
    try {
      await appendLead(row);
    } catch (e) {
      console.error('[leads] Google Sheets append failed', e instanceof Error ? e.message : e, { leadId });
      return jsonError('We couldn’t save your details right now. Please try again in a moment or message us on WhatsApp.', 502);
    }
  } else {
    // Keeps the site usable before Sheets is set up; the lead stays in the server logs.
    console.error('[leads] Google Sheets is not configured. Lead recorded in logs only:', JSON.stringify(row));
  }

  recent.set(d.idempotencyKey, { at: now, body });
  return Response.json(body);
}
