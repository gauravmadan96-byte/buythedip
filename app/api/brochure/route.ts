import { buildBrochurePdf } from '@/lib/report/brochure';

/** GET /api/brochure: the course brochure PDF, generated from the academy content file. */
export const revalidate = 3600;

export async function GET() {
  const pdf = await buildBrochurePdf();
  return new Response(Buffer.from(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Buuy-The-Dip-Academy-Brochure.pdf"',
      'Cache-Control': 'public, max-age=3600',
      'X-Robots-Tag': 'noindex',
    },
  });
}
