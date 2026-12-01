import type { AnnualFinancials } from '@/lib/market/types';
import { fiscalLabel, formatLarge } from '@/lib/format';

/**
 * Server-rendered SVG: revenue bars + net profit line for up to 5 years.
 * No JavaScript, so it loads instantly and is visible to crawlers via
 * the accessible table that follows it.
 */
export function FinancialsChart({ history, currency }: { history: AnnualFinancials[]; currency: string }) {
  const rows = history.filter((h) => h.revenue != null);
  if (rows.length < 2) {
    return <p className="text-sm text-ink-muted">Not enough annual data to chart revenue and profit.</p>;
  }
  const W = 640, H = 260, padL = 16, padR = 16, padT = 20, padB = 34;
  const maxV = Math.max(...rows.map((r) => Math.max(r.revenue ?? 0, r.netIncome ?? 0)));
  const minV = Math.min(0, ...rows.map((r) => r.netIncome ?? 0));
  const y = (v: number) => padT + ((maxV - v) / (maxV - minV || 1)) * (H - padT - padB);
  const slot = (W - padL - padR) / rows.length;
  const bw = Math.min(84, slot * 0.66);
  // Net profit uses its own scale (upper part of the chart) so its trend is
  // visible even when profit is a small fraction of revenue.
  const profits = rows.map((r) => r.netIncome).filter((v): v is number => v != null);
  const pMax = Math.max(...profits, 0);
  const pMin = Math.min(...profits, 0);
  const py = (v: number) => padT + 18 + ((pMax - v) / (pMax - pMin || 1)) * ((H - padT - padB) * 0.45);
  const pts = rows
    .map((r, i) => (r.netIncome == null ? null : `${padL + slot * (i + 0.5)},${py(r.netIncome)}`))
    .filter(Boolean)
    .join(' ');

  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-labelledby="fin-chart-title">
        <title id="fin-chart-title">{`Revenue (bars) and net profit (line) for the last ${rows.length} fiscal years`}</title>
        <line x1={padL} x2={W - padR} y1={y(0)} y2={y(0)} stroke="#1a3a70" />
        {rows.map((r, i) => {
          const x = padL + slot * (i + 0.5);
          const top = y(r.revenue!);
          return (
            <g key={r.fiscalYearEnd}>
              <rect x={x - bw / 2} y={top} width={bw} height={y(0) - top} rx="5" fill="#03CE60" opacity={0.45 + (i / rows.length) * 0.55} />
              <text x={x} y={H - padB - 8} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="600">
                {formatLarge(r.revenue, currency)}
              </text>
              <text x={x} y={H - 12} textAnchor="middle" fill="#7d8aa3" fontSize="12">
                {fiscalLabel(r.fiscalYearEnd)}
              </text>
            </g>
          );
        })}
        <polyline points={pts} fill="none" stroke="#f5c451" strokeWidth="2.5" strokeLinejoin="round" />
        {rows.map((r, i) =>
          r.netIncome == null ? null : (
            <g key={i}>
              <circle cx={padL + slot * (i + 0.5)} cy={py(r.netIncome)} r="4.5" fill="#08183a" stroke="#f5c451" strokeWidth="2" />
              <text x={padL + slot * (i + 0.5)} y={py(r.netIncome) - 10} textAnchor="middle" fill="#f5c451" fontSize="11" fontWeight="600">
                {formatLarge(r.netIncome, currency)}
              </text>
            </g>
          ),
        )}
      </svg>
      <figcaption className="mt-3 flex flex-wrap gap-4 text-xs text-ink-subtle">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-sea" /> Revenue
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-amber-300" /> Net profit (own scale)
        </span>
      </figcaption>
    </figure>
  );
}

export function FinancialsTable({ history, currency }: { history: AnnualFinancials[]; currency: string }) {
  if (history.length === 0) return null;
  const rows: [string, (a: AnnualFinancials) => number | null][] = [
    ['Revenue', (a) => a.revenue],
    ['Net profit', (a) => a.netIncome],
    ['Operating cash flow', (a) => a.operatingCashFlow],
    ['Free cash flow', (a) => a.freeCashFlow],
    ['Total debt', (a) => a.totalDebt],
    ['Shareholders’ equity', (a) => a.equity],
  ];
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-sm">
        <caption className="sr-only">Annual financial summary</caption>
        <thead>
          <tr className="border-b border-navy-700 text-left text-ink-subtle">
            <th scope="col" className="py-2 pr-4 font-medium">
              {currency}
            </th>
            {history.map((h) => (
              <th key={h.fiscalYearEnd} scope="col" className="py-2 pl-4 text-right font-medium">
                {fiscalLabel(h.fiscalYearEnd)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, get]) => (
            <tr key={label} className="border-b border-navy-700/50">
              <th scope="row" className="py-2 pr-4 text-left font-medium text-ink-muted">
                {label}
              </th>
              {history.map((h) => (
                <td key={h.fiscalYearEnd} className="py-2 pl-4 text-right tabular-nums text-white">
                  {formatLarge(get(h), currency)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
