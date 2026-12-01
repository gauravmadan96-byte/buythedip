/** Consistent 24px line icons (1.75 stroke) for academy sections. */
type P = { className?: string };
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, viewBox: '0 0 24 24', 'aria-hidden': true };

export const ClassroomIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M7 12l3-3 2 2 4-4M8 20h8M12 16v4" />
  </svg>
);
export const PulseIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M3 12h4l2-5 4 10 2-5h6" />
  </svg>
);
export const ChatBubbleIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.4A8 8 0 1121 12z" />
    <path d="M8.5 10.5h7M8.5 13.5h4" />
  </svg>
);
export const JournalIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 3h11a2 2 0 012 2v14a2 2 0 01-2 2H6z" />
    <path d="M6 3v18M10 8h5M10 12h5" />
  </svg>
);
export const CalendarIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);
export const UserIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0116 0" />
  </svg>
);
export const ShieldIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);
export const MapPinIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);
export const AwardIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="9" r="6" />
    <path d="M8.5 14L7 21l5-2.5L17 21l-1.5-7" />
  </svg>
);
export const ClockIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
