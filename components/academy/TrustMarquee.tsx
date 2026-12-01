const items = [
  'NISM-certified mentor',
  '10+ years of trading experience',
  'Thousands of students trained',
  'Live-market practice',
  'Risk management first',
  'No tips. No calls.',
  'Classroom + live mentorship',
];

/** Scrolling band of trust points. Duplicated once so the loop is seamless. */
export function TrustMarquee() {
  return (
    <div className="marquee overflow-hidden border-y border-navy-700 bg-[linear-gradient(90deg,#0E1928,#16273D_50%,#0E1928)] py-4" aria-label="Why students choose Buy The Dip">
      <ul className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <li key={i} className="flex items-center gap-10 text-sm font-semibold text-white/85" aria-hidden={i >= items.length ? true : undefined}>
            {t}
            <span className="h-1.5 w-1.5 rotate-45 bg-[linear-gradient(135deg,#F0D08C,#D6A84F)]" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}
