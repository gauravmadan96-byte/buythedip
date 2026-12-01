import type { Rating } from '@/lib/analysis/fundamental';
import { cn } from '@/lib/utils';

const ratingStyle: Record<Rating, { text: string; cls: string }> = {
  good: { text: 'Good', cls: 'bg-sea/15 text-sea-light border-sea/30' },
  fair: { text: 'Fair', cls: 'bg-amber-400/10 text-amber-300 border-amber-400/30' },
  weak: { text: 'Weak', cls: 'bg-red-500/10 text-red-300 border-red-400/30' },
  na: { text: 'N/A', cls: 'bg-navy-700/50 text-ink-subtle border-navy-700' },
};

export function RatingBadge({ rating, className }: { rating: Rating; className?: string }) {
  const s = ratingStyle[rating];
  return <span className={cn('rounded-full border px-2 py-0.5 text-[11px] font-semibold', s.cls, className)}>{s.text}</span>;
}

/** Metric card with an always-crawlable explanation inside <details>. */
export function MetricCard({
  label,
  value,
  sub,
  rating,
  insight,
  what,
  why,
}: {
  label: string;
  value: string;
  sub?: string;
  rating: Rating;
  insight: string;
  what: string;
  why: string;
}) {
  return (
    <article className="card flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-ink-muted">{label}</h3>
        <RatingBadge rating={rating} />
      </div>
      <p className="mt-2 text-2xl font-bold tabular-nums text-white">{value}</p>
      {sub && <p className="text-xs text-ink-subtle">{sub}</p>}
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{insight}</p>
      <details className="group mt-3 border-t border-navy-700/70 pt-3">
        <summary className="cursor-pointer list-none text-xs font-semibold text-sea-light marker:hidden">
          <span className="group-open:hidden">What does this mean? +</span>
          <span className="hidden group-open:inline">Hide explanation −</span>
        </summary>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{what}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{why}</p>
      </details>
    </article>
  );
}

/** Server-rendered circular score gauge. */
export function ScoreGauge({ score, label, size = 132 }: { score: number | null; label: string; size?: number }) {
  const r = 52;
    const pct = score == null ? 0 : score / 100;
  const color = score == null ? '#7d8aa3' : score >= 60 ? '#34c38f' : score >= 45 ? '#f5c451' : '#ef5d68';
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={score == null ? 'Score unavailable' : `Fundamental score ${score} out of 100`}>
        <circle cx="60" cy="60" r={r} fill="none" stroke="#1a3a70" strokeWidth="10" />
        {pct > 0 && (
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${pct * 100} 100`}
            transform="rotate(-90 60 60)"
            className="gauge-arc"
            style={{ '--len': pct * 100 } as React.CSSProperties}
          />
        )}
        <text x="60" y="62" textAnchor="middle" fill="#fff" fontSize="30" fontWeight="800">
          {score ?? '—'}
        </text>
        <text x="60" y="82" textAnchor="middle" fill="#a9b4c8" fontSize="11" fontWeight="600">
          out of 100
        </text>
      </svg>
      <p className="mt-1 text-sm font-semibold" style={{ color }}>
        {label}
      </p>
    </div>
  );
}

export function ProgressBar({ value, className }: { value: number | null; className?: string }) {
  const pct = value == null ? 0 : Math.max(0, Math.min(1, value)) * 100;
  const color = value == null ? 'bg-navy-700' : value >= 0.6 ? 'bg-sea-light' : value >= 0.45 ? 'bg-amber-300' : 'bg-red-400';
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-navy-700/70', className)}>
      <div className={cn('bar-grow h-full rounded-full', color)} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function SectionHeading({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}
