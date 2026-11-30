/**
 * Lightweight illustrated header for each learn guide (inline SVG,
 * no image request). Decorative — the card title carries the meaning.
 */
const G = '#34c38f';
const R = '#ef5d68';
const Y = '#f5c451';
const B = '#6aa8ff';
const L = '#1a3a70';

const art: Record<string, React.ReactNode> = {
  'stock-market-basics': (
    <>
      {/* exchange building */}
      <path d="M120 40 L180 66 H60 Z" fill={G} />
      {[78, 104, 130, 156].map((x) => (
        <rect key={x} x={x - 6} y="72" width="12" height="44" rx="2" fill={B} opacity=".85" />
      ))}
      <rect x="62" y="118" width="116" height="10" rx="3" fill={G} />
      <rect x="54" y="130" width="132" height="8" rx="3" fill={L} />
    </>
  ),
  'fundamental-analysis': (
    <>
      {[38, 56, 74, 96].map((h, i) => (
        <rect key={i} x={70 + i * 28} y={136 - h} width="18" height={h} rx="3" fill={G} opacity={0.45 + i * 0.18} />
      ))}
      <polyline points="79,112 107,98 135,84 163,56" fill="none" stroke={Y} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="163" cy="56" r="5" fill={Y} />
    </>
  ),
  'technical-analysis': (
    <>
      <polyline points="50,120 78,96 100,108 128,70 150,84 190,40" fill="none" stroke={G} strokeWidth="3.5" strokeLinejoin="round" />
      <polyline points="50,128 80,112 110,104 140,88 190,66" fill="none" stroke={B} strokeWidth="2.5" strokeDasharray="6 5" />
      <line x1="44" y1="140" x2="196" y2="140" stroke={L} strokeWidth="2" />
    </>
  ),
  'candlestick-patterns': (
    <>
      {[
        [70, 60, 118, 76, 108, R],
        [100, 72, 132, 90, 124, R],
        [130, 54, 130, 64, 118, G],
        [160, 34, 92, 42, 80, G],
      ].map(([x, hi, lo, top, bot, c], i) => (
        <g key={i}>
          <line x1={x} y1={hi} x2={x} y2={lo} stroke={c as string} strokeWidth="2.5" />
          <rect x={(x as number) - 9} y={top} width="18" height={(bot as number) - (top as number)} rx="2" fill={c as string} />
        </g>
      ))}
    </>
  ),
  'risk-management': (
    <>
      <path d="M120 34 L166 52 V86 C166 112 146 130 120 140 C94 130 74 112 74 86 V52 Z" fill={L} stroke={G} strokeWidth="3" />
      <path d="M100 88 l14 14 26 -30" fill="none" stroke={G} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'trading-psychology': (
    <>
      {/* balance scale: fear vs greed */}
      <line x1="120" y1="40" x2="120" y2="132" stroke={B} strokeWidth="4" />
      <rect x="96" y="130" width="48" height="8" rx="3" fill={B} />
      <line x1="70" y1="62" x2="170" y2="50" stroke={B} strokeWidth="4" strokeLinecap="round" />
      <path d="M52 96 a18 10 0 0 0 36 0 Z" fill={R} />
      <line x1="70" y1="62" x2="56" y2="96" stroke={B} strokeWidth="1.5" />
      <line x1="70" y1="62" x2="84" y2="96" stroke={B} strokeWidth="1.5" />
      <path d="M152 84 a18 10 0 0 0 36 0 Z" fill={G} />
      <line x1="170" y1="50" x2="156" y2="84" stroke={B} strokeWidth="1.5" />
      <line x1="170" y1="50" x2="184" y2="84" stroke={B} strokeWidth="1.5" />
      <circle cx="120" cy="40" r="6" fill={Y} />
    </>
  ),
  'long-term-investing': (
    <>
      <path d="M50 136 C100 132 130 116 150 90 C162 74 172 56 190 36" fill="none" stroke={G} strokeWidth="4" strokeLinecap="round" />
      <path d="M50 136 C100 132 130 116 150 90 C162 74 172 56 190 36 V140 H50 Z" fill={G} opacity=".15" />
      {/* sprout */}
      <line x1="78" y1="136" x2="78" y2="108" stroke={G} strokeWidth="3" />
      <path d="M78 114 c-14 0 -20 -10 -20 -18 c12 0 20 6 20 18z M78 108 c12 0 18 -8 18 -16 c-10 0 -18 6 -18 16z" fill={G} />
    </>
  ),
};

export function TopicArt({ slug, className = '' }: { slug: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-navy-700/70 bg-navy-900 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 170" className="h-full w-full">
        <defs>
          <pattern id={`grid-${slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#1a3a70" strokeOpacity=".45" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="240" height="170" fill={`url(#grid-${slug})`} />
        {art[slug]}
      </svg>
    </div>
  );
}
