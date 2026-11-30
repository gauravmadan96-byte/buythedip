import { analyseFundamentals } from '@/lib/analysis/fundamental';
import { analyseTechnicals } from '@/lib/analysis/technical';
import { displayTicker } from '@/lib/content/stocks';
import { istDate, verifyDownloadToken } from '@/lib/leads/token';
import { getCandles, getCompany } from '@/lib/market';
import { isValidSymbol } from '@/lib/market/symbols';
import { clientIp, jsonError, rateLimit } from '@/lib/rate-limit';
import { buildReportPdf } from '@/lib/report/pdf';

export const maxDuration = 30;

/**
 * GET /api/report/RELIANCE.NS?lid=…&exp=…&sig=…
 * Streams the complete research report PDF. Requires a signed link
 * issued by /api/leads after the lead form is submitted.
 */
export async function GET(req: Request, ctx: { params: Promise<{ symbol: string }> }) {
  const symbol = decodeURIComponent((await ctx.params).symbol).toUpperCase();
  const url = new URL(req.url);
  const lid = url.searchParams.get('lid') ?? '';
  const exp = Number(url.searchParams.get('exp'));
  const sig = url.searchParams.get('sig') ?? '';

  if (!isValidSymbol(symbol)) return jsonError('Invalid symbol.', 400);
  if (!verifyDownloadToken(lid, symbol, exp, sig)) {
    return jsonError('This download link is invalid or has expired. Please request the report again.', 403);
  }
  const rl = rateLimit(`report:${clientIp(req)}`, 10, 10 * 60_000);
  if (!rl.ok) return jsonError('Too many downloads. Please try again shortly.', 429);

  try {
    const company = await getCompany(symbol);
    if (!company) return jsonError('Stock not found.', 404);
    const report = analyseFundamentals(company);
    let technical = null;
    try {
      technical = analyseTechnicals(await getCandles(symbol, '1d'));
    } catch {
      technical = null; // the report still works without the technical section
    }
    const pdf = await buildReportPdf({ company, report, technical, leadId: lid });
    const date = istDate();
    return new Response(Buffer.from(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="BuyTheDip-${displayTicker(symbol).replace(/[^A-Z0-9-]/g, '')}-Research-Report-${date}.pdf"`,
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch (e) {
    console.error('[report] generation failed', symbol, e instanceof Error ? e.message : e);
    return jsonError('The report could not be generated right now because market data is unavailable. Please try again shortly.', 503);
  }
}
