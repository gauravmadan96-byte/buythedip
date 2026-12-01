import type { Drawdown } from '@/lib/analysis/drawdown';
import type { Candle } from '@/lib/market/types';

const W = 1200;
const H = 300;
const PAD_T = 30;
const PAD_B = 10;

function fmtDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/**
 * The hero's signature moment: a year of real Nifty 50 closes, drawn on
 * load, with the year's biggest dip and the recovery since marked on it.
 * Pure SVG + CSS (no JS), so it's instant and costs nothing to hydrate.
 */
export function HeroChart({ candles, dip, label, latest }: { candles: Candle[]; dip: Drawdown | null; label: string; latest?: number }) {
  const closes = candles.map((c) => c.close);
  const min = Math.min(...closes);
  const max = Math.max(...closes);
  const x = (i: number) => (i / (closes.length - 1)) * W;
  const y = (v: number) => PAD_T + ((max - v) / (max - min || 1)) * (H - PAD_T - PAD_B);
  const line = closes.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const area = `${line}L${W},${H}L0,${H}Z`;

  const last = candles[candles.length - 1];
  const now = latest ?? last.close;
  const recovery = dip ? now / dip.trough - 1 : null;
  const pct = (i: number) => `${(x(i) / W) * 100}%`;
  const top = (v: number) => `${(y(v) / H) * 100}%`;

  return (
    <figure className="relative" aria-label={`${label} closing prices over the last 12 months`}>
      <div className="relative h-[220px] sm:h-[280px] lg:h-[320px]">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5ee3a8" stopOpacity="0.28" />
              <stop offset="1" stopColor="#5ee3a8" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#1c2f57" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
          ))}
          {dip && (
            <rect
              x={x(dip.peakIndex)}
              width={x(dip.troughIndex) - x(dip.peakIndex)}
              y="0"
              height={H}
              fill="#f2b84b"
              fillOpacity="0.07"
              className="animate-fade-in [animation-delay:1.6s] motion-reduce:animate-none"
            />
          )}
          <path d={area} fill="url(#hero-area)" className="animate-fade-in [animation-delay:1.2s] [animation-duration:1s] motion-reduce:animate-none" />
          <path
            d={line}
            fill="none"
            stroke="#5ee3a8"
            strokeWidth="2.5"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            className="hero-line"
          />
        </svg>

        {/* Annotations are HTML so text stays crisp at any aspect ratio */}
        {dip && (
          <div className="absolute" style={{ left: pct(dip.troughIndex), top: top(dip.trough) }}>
            <div className="animate-pop-in [animation-delay:1.7s] motion-reduce:animate-none">
              <span className="absolute left-0 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-navy-950 bg-dip shadow-[0_0_0_6px_rgba(242,184,75,.2)]" />
              <div className="-mt-14 -translate-x-1/2 whitespace-nowrap rounded-lg border border-dip/30 bg-navy-950/90 px-3 py-1.5 text-xs backdrop-blur">
                <span className="font-semibold text-dip">The dip: {(dip.depth * 100).toFixed(1)}%</span>
                <span className="ml-1.5 text-ink-subtle">{fmtDate(candles[dip.troughIndex].time)}</span>
              </div>
            </div>
          </div>
        )}
        <div className="absolute right-0" style={{ top: top(last.close) }}>
          <span className="absolute right-0 top-0 h-3 w-3 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-navy-950 bg-sea-light shadow-[0_0_0_6px_rgba(94,227,168,.2)] animate-fade-in [animation-delay:2.3s] motion-reduce:animate-none" />
          <div className="-mt-12 mr-3 animate-pop-in whitespace-nowrap rounded-lg border border-sea/30 bg-navy-950/90 px-3 py-1.5 text-right text-xs backdrop-blur [animation-delay:2.3s] motion-reduce:animate-none">
            <span className="font-semibold text-sea-light">
              {recovery != null ? `${recovery >= 0 ? '+' : ''}${(recovery * 100).toFixed(1)}% since the dip` : 'Latest'}
            </span>
            <span className="ml-1.5 tabular-nums text-ink-subtle">{now.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
        <span>
          {label}, daily closes, {fmtDate(candles[0].time)} to {fmtDate(last.time)}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sea-light" aria-hidden="true" /> Live data, updated every 15 minutes
        </span>
      </figcaption>
    </figure>
  );
}

/** Tiny server-rendered sparkline. */
export function Sparkline({ values, className = '', up }: { values: number[]; className?: string; up?: boolean }) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pts = values.map((v, i) => `${((i / (values.length - 1)) * 100).toFixed(2)},${(28 - ((v - min) / (max - min || 1)) * 26).toFixed(2)}`).join(' ');
  const color = up ?? values[values.length - 1] >= values[0] ? '#5ee3a8' : '#f06470';
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className={className} aria-hidden="true">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}
