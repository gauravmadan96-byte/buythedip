import 'server-only';
import { PDFDocument, PDFFont, PDFPage, rgb, StandardFonts } from 'pdf-lib';
import { academyFaqs, centre, mentor, modules, philosophy, programs } from '../content/academy';
import { site } from '../site';
import { pdfSafe } from './pdf';

/**
 * Course brochure generated from lib/content/academy.ts, so it always
 * matches the website. Replaced by a designed PDF once `brochure.file` is set.
 */

const NAVY = rgb(16 / 255, 28 / 255, 44 / 255);
const GREEN = rgb(3 / 255, 206 / 255, 96 / 255);
const GOLD = rgb(214 / 255, 168 / 255, 79 / 255);
const RED = rgb(1, 3 / 255, 7 / 255);
const INK = rgb(0.12, 0.15, 0.2);
const MUTED = rgb(100 / 255, 116 / 255, 139 / 255);
const SOFT = rgb(244 / 255, 246 / 255, 245 / 255);
const WHITE = rgb(1, 1, 1);

const W = 595.28;
const H = 841.89;
const M = 52;
const CW = W - M * 2;

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const words = pdfSafe(text).split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(t, size) > width && line) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

export async function buildBrochurePdf(): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`${site.name} Academy: Programme Brochure`);
  doc.setAuthor(site.name);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const program = programs.find((p) => p.flagship) ?? programs[0];

  const text = (page: PDFPage, s: string, x: number, y: number, size: number, f = font, color = INK) =>
    page.drawText(pdfSafe(s), { x, y, size, font: f, color });
  const para = (page: PDFPage, s: string, x: number, y: number, size: number, width: number, color = INK, lh = 1.45) => {
    for (const l of wrap(s, font, size, width)) {
      page.drawText(l, { x, y, size, font, color });
      y -= size * lh;
    }
    return y;
  };

  /* ── Cover ── */
  const cover = doc.addPage([W, H]);
  cover.drawRectangle({ x: 0, y: 0, width: W, height: H, color: NAVY });
  // dip-and-recover line
  const pts: [number, number][] = [[M, 520], [170, 560], [250, 430], [330, 470], [420, 600], [W - M, 660]];
  for (let i = 0; i < pts.length - 1; i++) {
    cover.drawLine({ start: { x: pts[i][0], y: pts[i][1] }, end: { x: pts[i + 1][0], y: pts[i + 1][1] }, thickness: 4, color: i === 1 ? RED : GREEN });
  }
  cover.drawCircle({ x: 250, y: 430, size: 7, color: GOLD });
  text(cover, `${site.name} Academy`, M, H - 90, 16, bold, GOLD);
  text(cover, 'Become an independent,', M, 330, 34, bold, WHITE);
  text(cover, 'disciplined trader.', M, 290, 34, bold, WHITE);
  para(cover, program.tagline, M, 250, 13, CW, rgb(0.8, 0.84, 0.9));
  cover.drawRectangle({ x: M, y: 120, width: CW, height: 70, color: rgb(24 / 255, 39 / 255, 59 / 255) });
  text(cover, `Mentored by ${mentor.name}`, M + 18, 162, 15, bold, WHITE);
  text(cover, mentor.credentials.map((c) => `${c.value} ${c.label.toLowerCase()}`).join('   |   '), M + 18, 138, 10, font, GOLD);
  text(cover, site.url.replace(/^https?:\/\//, ''), M, 70, 10, font, rgb(0.6, 0.66, 0.74));

  /* ── Page 2: program + mentor ── */
  const p2 = doc.addPage([W, H]);
  let y = H - M - 10;
  text(p2, program.name, M, y, 20, bold, NAVY);
  y = para(p2, program.forWho, M, y - 24, 11, CW, MUTED);

  y -= 14;
  text(p2, 'Program details', M, y, 13, bold, NAVY);
  y -= 8;
  const details: [string, string | null][] = [
    ['Duration', program.duration],
    ['Format', program.mode],
    ['Batch timings', program.batchTimings],
    ['Language', program.language],
    ['Fee', program.fee],
    ['Next batch', program.nextBatch],
  ];
  for (const [k, v] of details.filter(([key, val]) => val && key !== 'Fee')) {
    y -= 22;
    p2.drawRectangle({ x: M, y: y - 6, width: CW, height: 22, color: SOFT });
    text(p2, k, M + 10, y, 10.5, bold, INK);
    text(p2, v as string, M + 150, y, 10.5, font, INK);
  }
  y -= 22;
  text(p2, 'Batch timings and admission details are shared in your free counselling session.', M, y, 10, font, MUTED);

  y -= 36;
  text(p2, 'What you will be able to do', M, y, 13, bold, NAVY);
  y -= 6;
  for (const o of program.outcomes) {
    y -= 18;
    p2.drawRectangle({ x: M, y: y + 2, width: 6, height: 6, color: GREEN });
    y = para(p2, o, M + 16, y, 10.5, CW - 16) + 10.5 * 1.45 - 0;
    y -= 2;
  }

  y -= 30;
  text(p2, `Your mentor: ${mentor.name}`, M, y, 13, bold, NAVY);
  y -= 20;
  for (const b of mentor.bio) y = para(p2, b, M, y, 10.5, CW, INK) - 8;

  /* ── Page 3: modules + philosophy ── */
  const p3 = doc.addPage([W, H]);
  y = H - M - 10;
  text(p3, 'The learning journey', M, y, 20, bold, NAVY);
  y -= 14;
  modules.forEach((m, i) => {
    y -= 30;
    p3.drawCircle({ x: M + 11, y: y + 4, size: 11, color: NAVY });
    text(p3, String(i + 1), M + (i + 1 > 9 ? 5 : 8), y, 11, bold, GOLD);
    text(p3, m.title, M + 32, y, 12, bold, INK);
    y = para(p3, m.desc, M + 32, y - 16, 10, CW - 32, MUTED) + 10 * 1.45;
  });

  y -= 40;
  text(p3, 'Our philosophy', M, y, 16, bold, NAVY);
  y -= 6;
  for (const p of philosophy) {
    y -= 22;
    text(p3, p.title, M, y, 11, bold, INK);
    y = para(p3, p.desc, M, y - 14, 10, CW, MUTED) + 10 * 1.45;
  }

  /* ── Page 4: FAQ + contact ── */
  const p4 = doc.addPage([W, H]);
  y = H - M - 10;
  text(p4, 'Common questions', M, y, 20, bold, NAVY);
  y -= 10;
  for (const f of academyFaqs) {
    y -= 24;
    for (const l of wrap(f.q, bold, 11, CW)) {
      p4.drawText(l, { x: M, y, size: 11, font: bold, color: INK });
      y -= 15;
    }
    y = para(p4, f.a, M, y - 2, 10, CW, MUTED) + 10 * 1.45;
  }

  p4.drawRectangle({ x: M, y: 150, width: CW, height: 120, color: NAVY });
  text(p4, 'Book your free counselling session', M + 22, 236, 18, bold, WHITE);
  const wa = site.whatsappNumber ? `WhatsApp: +${site.whatsappNumber}` : 'Message us on WhatsApp from the website';
  text(p4, wa, M + 22, 210, 11, font, GREEN);
  text(p4, `Website: ${site.url.replace(/^https?:\/\//, '')}`, M + 22, 190, 11, font, rgb(0.8, 0.84, 0.9));
  if (centre.address) para(p4, `Centre: ${centre.address}`, M + 22, 170, 10, CW - 44, rgb(0.8, 0.84, 0.9));

  para(
    p4,
    `${site.name} provides trading and investing education only. We do not give stock tips, buy/sell calls or investment advice, and we do not promise returns. Trading in securities involves risk of loss.`,
    M,
    110,
    8.5,
    CW,
    MUTED,
  );

  return doc.save();
}
