/** Decorative candlestick strip for the hero: a dip, then a recovery. Pure CSS animation. */
const N = 34;
const candles = Array.from({ length: N }, (_, i) => {
  // price path: drift, a sharp dip around 35%, then a steady recovery
  const t = i / (N - 1);
  const base = 0.55 + 0.08 * Math.sin(i * 1.3) - (t > 0.25 && t < 0.42 ? (t - 0.25) * 2.2 : t >= 0.42 ? 0.37 - (t - 0.42) * 1.25 : 0);
  const prev = i === 0 ? base : 0.55 + 0.08 * Math.sin((i - 1) * 1.3);
  const up = i % 3 !== 1 ? t > 0.42 || (t < 0.25 && i % 2 === 0) : false;
  const body = 18 + ((i * 37) % 26);
  return { x: i * (100 / N), y: Math.max(0.12, Math.min(0.9, base)) * 100, body, up: t > 0.42 ? up || i % 4 !== 2 : up && t < 0.25, prev };
});

export function HeroCandles({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-56 ${className}`} aria-hidden="true">
      <div className="container relative h-full">
        {candles.map((c, i) => (
          <span
            key={i}
            className="candle absolute flex w-[1.2%] min-w-[5px] flex-col items-center"
            style={{ left: `${c.x}%`, bottom: `${Math.round((1 - c.y / 100) * 70)}%`, animationDelay: `${i * 35}ms, ${1 + (i % 7) * 0.4}s` }}
          >
            <span className={`h-4 w-px ${c.up ? 'bg-sea/50' : 'bg-down/50'}`} />
            <span className={`w-full rounded-[2px] ${c.up ? 'bg-sea/60' : 'bg-down/60'}`} style={{ height: c.body }} />
            <span className={`h-3 w-px ${c.up ? 'bg-sea/50' : 'bg-down/50'}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
