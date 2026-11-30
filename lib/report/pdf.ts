import 'server-only';
import { PDFDocument, PDFFont, PDFPage, rgb, StandardFonts } from 'pdf-lib';
import type { FundamentalReport, Rating } from '../analysis/fundamental';
import { fundamentalGlossary, technicalGlossary } from '../analysis/glossary';
import type { TechnicalReport } from '../analysis/technical';
import { fiscalLabel, formatDate, formatLarge, formatPct, formatPrice, formatRatio } from '../format';
import type { CompanyData } from '../market/types';
import { displayTicker } from '../content/stocks';
import { site } from '../site';

/**
 * Builds the "Complete Research Report" PDF server-side with pdf-lib
 * (pure JS, no native deps, works on Vercel serverless).
 */

const NAVY = rgb(10 / 255, 31 / 255, 68 / 255);
const SEA = rgb(27 / 255, 156 / 255, 107 / 255);
const INK = rgb(0.13, 0.16, 0.22);
const MUTED = rgb(0.4, 0.44, 0.52);
const LINE = rgb(0.86, 0.88, 0.92);
const LIGHT = rgb(0.96, 0.97, 0.98);
const RATING_COLOR: Record<Rating, ReturnType<typeof rgb>> = {
  good: rgb(0.08, 0.55, 0.36),
  fair: rgb(0.72, 0.5, 0.05),
  weak: rgb(0.78, 0.2, 0.22),
  na: MUTED,
};

const W = 595.28;
const H = 841.89;
const M = 48; // margin
const CONTENT_W = W - M * 2;

/** Standard PDF fonts only support WinAnsi — map common Unicode to safe text. */
export function pdfSafe(s: string): string {
  return s
    .replace(/₹/g, 'Rs. ')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/×/g, 'x')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/[•·]/g, '-')
    .replace(/…/g, '...')
    .replace(/[▲]/g, '+')
    .replace(/[▼]/g, '-')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, '');
}

class Writer {
  doc: PDFDocument;
  page!: PDFPage;
  y = 0;
  pageNo = 0;
  constructor(
    doc: PDFDocument,
    readonly font: PDFFont,
    readonly bold: PDFFont,
    readonly footer: string,
  ) {
    this.doc = doc;
    this.newPage();
  }

  newPage() {
    this.page = this.doc.addPage([W, H]);
    this.pageNo++;
    this.y = H - M;
    let f = pdfSafe(this.footer);
    while (this.font.widthOfTextAtSize(f, 7.5) > CONTENT_W - 50) f = `${f.slice(0, -4)}...`;
    this.page.drawLine({ start: { x: M, y: 36 }, end: { x: W - M, y: 36 }, thickness: 0.5, color: LINE });
    this.page.drawText(f, { x: M, y: 24, size: 7.5, font: this.font, color: MUTED });
    const pn = `Page ${this.pageNo}`;
    this.page.drawText(pn, { x: W - M - this.font.widthOfTextAtSize(pn, 7.5), y: 24, size: 7.5, font: this.font, color: MUTED });
  }

  ensure(h: number) {
    if (this.y - h < 50) this.newPage();
  }

  wrap(text: string, size: number, maxW: number, font = this.font): string[] {
    const words = pdfSafe(text).split(/\s+/);
    const lines: string[] = [];
    let line = '';
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (font.widthOfTextAtSize(test, size) > maxW && line) {
        lines.push(line);
        line = w;
      } else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }

  text(text: string, opts: { size?: number; bold?: boolean; color?: ReturnType<typeof rgb>; x?: number; maxW?: number; gap?: number } = {}) {
    const size = opts.size ?? 9.5;
    const font = opts.bold ? this.bold : this.font;
    const lines = this.wrap(text, size, opts.maxW ?? CONTENT_W, font);
    const lh = size * 1.4;
    for (const l of lines) {
      this.ensure(lh);
      this.page.drawText(l, { x: opts.x ?? M, y: this.y - size, size, font, color: opts.color ?? INK });
      this.y -= lh;
    }
    this.y -= opts.gap ?? 2;
  }

  heading(text: string) {
    this.ensure(40);
    this.y -= 10;
    this.page.drawRectangle({ x: M, y: this.y - 16, width: 3, height: 16, color: SEA });
    this.page.drawText(pdfSafe(text), { x: M + 10, y: this.y - 13, size: 13, font: this.bold, color: NAVY });
    this.y -= 26;
  }

  /** Simple table; columns as fractions of content width. */
  table(head: string[], rows: string[][], cols: number[], opts: { size?: number; colors?: (ReturnType<typeof rgb> | null)[][] } = {}) {
    const size = opts.size ?? 8.5;
    const pad = 5;
    const widths = cols.map((c) => c * CONTENT_W);
    const drawRow = (cells: string[], isHead: boolean, colors?: (ReturnType<typeof rgb> | null)[]) => {
      const wrapped = cells.map((c, i) => this.wrap(c, size, widths[i] - pad * 2, isHead ? this.bold : this.font));
      const h = Math.max(...wrapped.map((w) => w.length)) * size * 1.35 + pad * 2;
      this.ensure(h);
      if (isHead) this.page.drawRectangle({ x: M, y: this.y - h, width: CONTENT_W, height: h, color: LIGHT });
      let x = M;
      wrapped.forEach((lines, i) => {
        lines.forEach((l, j) =>
          this.page.drawText(l, {
            x: x + pad,
            y: this.y - pad - size - j * size * 1.35,
            size,
            font: isHead ? this.bold : this.font,
            color: colors?.[i] ?? (isHead ? NAVY : INK),
          }),
        );
        x += widths[i];
      });
      this.page.drawLine({ start: { x: M, y: this.y - h }, end: { x: M + CONTENT_W, y: this.y - h }, thickness: 0.5, color: LINE });
      this.y -= h;
    };
    drawRow(head, true);
    rows.forEach((r, i) => drawRow(r, false, opts.colors?.[i]));
    this.y -= 8;
  }
}

const RATING_TEXT: Record<Rating, string> = { good: 'Good', fair: 'Fair', weak: 'Weak', na: 'N/A' };

export async function buildReportPdf(opts: {
  company: CompanyData;
  report: FundamentalReport;
  technical: TechnicalReport | null;
  leadId: string;
}): Promise<Uint8Array> {
  const { company, report, technical, leadId } = opts;
  const { quote, profile, stats } = company;
  const cur = quote.currency;
  const fcur = company.financialCurrency ?? cur;
  const ticker = displayTicker(quote.symbol);

  const doc = await PDFDocument.create();
  doc.setTitle(`${quote.name} (${ticker}) Research Report`);
  doc.setAuthor(site.name);
  doc.setSubject('Fundamental and technical stock analysis');
  doc.setCreator(site.name);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const w = new Writer(
    doc,
    font,
    bold,
    `${site.name} | ${ticker} | ${formatDate(company.fetchedAt)} | Ref ${leadId} | Educational use only, not investment advice`,
  );
  const p = w.page;

  // ── Cover header ──
  p.drawRectangle({ x: 0, y: H - 150, width: W, height: 150, color: NAVY });
  p.drawText(site.name.toUpperCase(), { x: M, y: H - 46, size: 10, font: bold, color: SEA });
  p.drawText('Stock Research Report', { x: M, y: H - 62, size: 9, font, color: rgb(0.75, 0.8, 0.88) });
  const nameLines = w.wrap(quote.name, 22, CONTENT_W - 130, bold);
  nameLines.slice(0, 2).forEach((l, i) => p.drawText(l, { x: M, y: H - 92 - i * 26, size: 22, font: bold, color: rgb(1, 1, 1) }));
  p.drawText(pdfSafe(`${ticker} - ${quote.exchange} - ${profile.sector ?? ''}${profile.industry ? ` / ${profile.industry}` : ''}`), {
    x: M,
    y: H - 92 - nameLines.slice(0, 2).length * 26 + 4,
    size: 9,
    font,
    color: rgb(0.75, 0.8, 0.88),
  });
  // score badge
  p.drawCircle({ x: W - M - 48, y: H - 82, size: 40, color: rgb(1, 1, 1) });
  const sc = report.score == null ? '-' : String(report.score);
  p.drawText(sc, { x: W - M - 48 - bold.widthOfTextAtSize(sc, 24) / 2, y: H - 86, size: 24, font: bold, color: NAVY });
  p.drawText('/100', { x: W - M - 58, y: H - 100, size: 8, font, color: MUTED });
  p.drawText(pdfSafe(report.scoreLabel), {
    x: W - M - 48 - font.widthOfTextAtSize(pdfSafe(report.scoreLabel), 8.5) / 2,
    y: H - 136,
    size: 8.5,
    font: bold,
    color: rgb(1, 1, 1),
  });
  w.y = H - 172;

  // ── Snapshot ──
  w.table(
    ['Price', 'Day change', 'Market cap', '52-week range', 'Price as of'],
    [
      [
        formatPrice(quote.price, cur, true),
        quote.changePercent == null ? '-' : `${quote.changePercent >= 0 ? '+' : ''}${quote.changePercent.toFixed(2)}%`,
        formatLarge(quote.marketCap, cur, true),
        `${formatPrice(quote.fiftyTwoWeekLow, cur, true)} - ${formatPrice(quote.fiftyTwoWeekHigh, cur, true)}`,
        `${formatDate(quote.asOf, true)}${quote.delayMinutes ? ` (delayed ${quote.delayMinutes} min)` : ''}`,
      ],
    ],
    [0.17, 0.15, 0.2, 0.26, 0.22],
  );

  // ── Summary ──
  w.heading('Summary');
  w.text(
    report.score == null
      ? `There is not enough reliable data to calculate a complete fundamental score for ${quote.name}. Missing: ${report.missing.join(', ')}.`
      : `${quote.name} scores ${report.score}/100 (${report.scoreLabel}) on our fundamental checklist. Financial health is rated ${report.health.label.toLowerCase()}: ${report.health.detail}`,
  );
  if (technical) w.text(`Technical picture: ${technical.summary}`, { gap: 6 });
  w.table(
    ['Category', 'Points', 'Assessment'],
    report.categories.map((c) => [
      c.label,
      c.max ? `${c.earned.toFixed(1)} / ${c.max}` : 'n/a',
      c.pct == null ? 'Insufficient data' : c.pct >= 0.75 ? 'Strong' : c.pct >= 0.5 ? 'Moderate' : 'Weak',
    ]),
    [0.3, 0.2, 0.5],
  );

  // ── Overview ──
  if (profile.description) {
    w.heading('Company overview');
    const desc = profile.description.length > 1100 ? `${profile.description.slice(0, 1100).replace(/\s\S*$/, '')}...` : profile.description;
    w.text(desc, { gap: 4 });
    const facts = [
      profile.sector && `Sector: ${profile.sector}`,
      profile.industry && `Industry: ${profile.industry}`,
      profile.employees && `Employees: ${profile.employees.toLocaleString('en-IN')}`,
      profile.website && `Website: ${profile.website}`,
    ].filter(Boolean);
    if (facts.length) w.text(facts.join('   |   '), { size: 8.5, color: MUTED, gap: 4 });
  }

  // ── Key metrics ──
  const m = report.metrics;
  w.heading('Key fundamental metrics');
  const metricRows: [keyof typeof fundamentalGlossary, string, Rating, string][] = [
    ['revenueGrowth', `${formatPct(m.revenueGrowth.value, 1, true)} YoY${m.revenueGrowth.secondary != null ? ` / ${formatPct(m.revenueGrowth.secondary)} 3y CAGR` : ''}`, m.revenueGrowth.rating, m.revenueGrowth.insight],
    ['profitGrowth', `${formatPct(m.profitGrowth.value, 1, true)} YoY${m.profitGrowth.secondary != null ? ` / ${formatPct(m.profitGrowth.secondary)} 3y CAGR` : ''}`, m.profitGrowth.rating, m.profitGrowth.insight],
    ['eps', formatPrice(stats.eps, cur, true), m.eps.rating, m.eps.insight],
    ['pe', formatRatio(m.pe.value, 1, 'x'), m.pe.rating, m.pe.insight],
    ['pb', formatRatio(m.pb.value, 2, 'x'), m.pb.rating, m.pb.insight],
    ['roe', formatPct(m.roe.value), m.roe.rating, m.roe.insight],
    ['roce', formatPct(m.roce.value), m.roce.rating, m.roce.insight],
    ['debtToEquity', formatRatio(m.debtToEquity.value), m.debtToEquity.rating, m.debtToEquity.insight],
    ['dividendYield', formatPct(m.dividendYield.value, 2), m.dividendYield.rating, m.dividendYield.insight],
    ['netMargin', formatPct(m.netMargin.value), m.netMargin.rating, m.netMargin.insight],
    ['operatingMargin', formatPct(m.operatingMargin.value), m.operatingMargin.rating, m.operatingMargin.insight],
    ['cashFlow', `OCF ${formatLarge(m.cashFlow.value, fcur, true)} / FCF ${formatLarge(m.cashFlow.secondary ?? null, fcur, true)}`, m.cashFlow.rating, m.cashFlow.insight],
  ];
  w.table(
    ['Metric', 'Value', 'Rating', 'What it shows for this company'],
    metricRows.map(([k, v, r, ins]) => [fundamentalGlossary[k].label, v, RATING_TEXT[r], ins]),
    [0.2, 0.22, 0.1, 0.48],
    { colors: metricRows.map(([, , r]) => [null, null, RATING_COLOR[r], null]) },
  );

  // ── Financial history ──
  if (report.history.length) {
    w.heading(`Financial performance (${fcur})`);
    const hist = report.history;
    const line = (label: string, get: (a: (typeof hist)[number]) => number | null) => [label, ...hist.map((h) => formatLarge(get(h), fcur, true))];
    const n = hist.length;
    w.table(
      ['', ...hist.map((h) => fiscalLabel(h.fiscalYearEnd))],
      [
        line('Revenue', (a) => a.revenue),
        line('Net profit', (a) => a.netIncome),
        line('EBIT', (a) => a.ebit),
        line('Operating cash flow', (a) => a.operatingCashFlow),
        line('Free cash flow', (a) => a.freeCashFlow),
        line('Total debt', (a) => a.totalDebt),
        line("Shareholders' equity", (a) => a.equity),
      ],
      [0.24, ...Array(n).fill(0.76 / n)],
      { size: 8 },
    );
  }

  // ── Strengths & risks ──
  w.heading('Strengths');
  if (report.strengths.length) report.strengths.forEach((s) => w.text(`+  ${s}`));
  else w.text('No standout strengths were identified from the financial data.', { color: MUTED });
  w.heading('Risks to watch');
  report.risks.forEach((r) => w.text(`-  ${r}`));
  w.text(
    '-  Business risks such as competition, regulation, management decisions and industry cycles are not captured by financial data. Read the latest annual report and management commentary.',
    { gap: 4 },
  );

  // ── Technical snapshot ──
  if (technical) {
    w.heading('Technical snapshot (daily chart)');
    const t = technical.indicators;
    const lvl = (type: 'support' | 'resistance') =>
      technical.levels.filter((l) => l.type === type).map((l) => formatPrice(l.price, cur, true)).join(', ') || '-';
    w.table(
      ['Indicator', 'Reading'],
      [
        ['Trend', `${technical.trend.label}: ${technical.trend.detail}`],
        ['RSI (14)', formatRatio(t.rsi, 1)],
        ['MACD / signal', `${formatRatio(t.macd, 2)} / ${formatRatio(t.macdSignal, 2)}`],
        ['SMA 20 / 50 / 200', `${formatPrice(t.sma20, cur, true)} / ${formatPrice(t.sma50, cur, true)} / ${formatPrice(t.sma200, cur, true)}`],
        ['Bollinger Bands', `${formatPrice(t.bbLower, cur, true)} - ${formatPrice(t.bbUpper, cur, true)}`],
        ['Volume vs 20-day avg', t.volumeRatio == null ? '-' : `${t.volumeRatio.toFixed(2)}x`],
        ['Support levels', lvl('support')],
        ['Resistance levels', lvl('resistance')],
        ['Overall technical bias', technical.bias],
      ],
      [0.3, 0.7],
    );
    technical.signals.forEach((s) => w.text(`${s.indicator}: ${s.reading}`, { size: 8.5 }));
  }

  // ── Methodology ──
  w.heading('How the score is calculated');
  w.text(fundamentalGlossary.score.what + ' Components without data are excluded and the score is scaled to the available points.', { gap: 4 });
  w.table(
    ['Component', 'Points', 'Thresholds'],
    report.components.map((c) => [c.label, c.earned == null ? 'No data' : `${c.earned} / ${c.max}`, c.basis]),
    [0.38, 0.14, 0.48],
  );

  // ── Glossary ──
  w.heading('Understanding the metrics');
  for (const g of Object.values(fundamentalGlossary)) {
    w.text(g.label, { bold: true, size: 9, gap: 0 });
    w.text(`${g.what} ${g.why}`, { size: 8.5, color: MUTED, gap: 4 });
  }
  if (technical) {
    for (const g of [technicalGlossary.rsi, technicalGlossary.macd, technicalGlossary.sma, technicalGlossary.supportResistance]) {
      w.text(g.label, { bold: true, size: 9, gap: 0 });
      w.text(g.what, { size: 8.5, color: MUTED, gap: 4 });
    }
  }

  // ── Disclaimer ──
  w.heading('Important disclaimer');
  w.text(
    `This report was generated automatically by ${site.name} from data provided by ${company.source} on ${formatDate(company.fetchedAt, true)}. It is for educational and informational purposes only and is not investment advice, a research report under any securities regulation, or a recommendation to buy, sell or hold any security. It is generated automatically and is not a recommendation from a SEBI-registered investment adviser or research analyst. Market data may be delayed or contain errors. Investing involves risk, including the loss of capital. Verify all figures in the company's official filings and consult a registered investment adviser before making investment decisions.`,
    { size: 8.5, color: MUTED },
  );

  return doc.save();
}
