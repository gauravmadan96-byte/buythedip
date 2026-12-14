/** Shared between client forms and the server API. */

export const INTERESTS = ['Mentorship Program', 'Free Counselling Session', 'Free Demo Class', 'Fundamental Analysis', 'Technical Analysis', 'Stock Market Learning', 'Offline Classes'] as const;
export type Interest = (typeof INTERESTS)[number];

export const EXPERIENCE_LEVELS = ['Complete beginner', 'Less than 1 year', '1–3 years', 'More than 3 years'] as const;

export const FORM_TYPES = ['report', 'enquiry', 'contact', 'brochure'] as const;
export type FormType = (typeof FORM_TYPES)[number];

export const LEAD_SOURCE_LABEL: Record<FormType, string> = {
  report: 'Report Download',
  enquiry: 'Counselling Session Request',
  contact: 'Contact Form',
  brochure: 'Brochure Download',
};

/** Minimum time between the form rendering and submission (bot check). */
export const MIN_FILL_MS = 2500;

export const NAME_RE = /^[\p{L} .'\-]{2,80}$/u;
export const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,24}$/;

/** Normalises and validates a phone number. Returns E.164-ish or null. */
export function normaliseMobile(raw: string): string | null {
  const cleaned = raw.replace(/[\s()\-]/g, '');
  if (/^(\+?91|0)?[6-9]\d{9}$/.test(cleaned)) return `+91${cleaned.slice(-10)}`; // Indian mobile
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) return cleaned; // international with country code
  return null;
}
