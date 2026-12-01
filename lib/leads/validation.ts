import { z } from 'zod';
import { EMAIL_RE, EXPERIENCE_LEVELS, FORM_TYPES, INTERESTS, NAME_RE, normaliseMobile } from './constants';

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => v || undefined);

export const leadSchema = z
  .object({
    form: z.enum(FORM_TYPES),
    name: z.string().trim().regex(NAME_RE, 'Please enter your full name (letters only).'),
    email: z.string().trim().toLowerCase().max(254).optional().default(''),
    mobile: z.string().trim().max(20).optional().default(''),
    interest: z.enum(INTERESTS).optional().or(z.literal('').transform(() => undefined)),
    experience: z.enum(EXPERIENCE_LEVELS).optional().or(z.literal('').transform(() => undefined)),
    message: optionalText(1500),
    stock: z
      .string()
      .trim()
      .regex(/^[A-Z0-9&.\-^]{1,20}$/)
      .optional()
      .or(z.literal('').transform(() => undefined)),
    pagePath: z.string().trim().max(200).regex(/^\/[\w\-/]*$/).optional().default('/'),
    utmSource: optionalText(100),
    utmCampaign: optionalText(100),
    consent: z.literal(true, { error: 'Please agree to the privacy policy to continue.' }),
    // anti-spam
    website: z.string().max(200).optional().default(''), // honeypot: must stay empty
    renderedAt: z.number().int().positive(),
    idempotencyKey: z.string().uuid(),
  })
  .superRefine((d, ctx) => {
    // Email is optional only for course enquiries (quick callback: name + mobile).
    if ((d.form !== 'enquiry' || d.email) && !EMAIL_RE.test(d.email)) {
      ctx.addIssue({ code: 'custom', path: ['email'], message: 'Please enter a valid email address.' });
    }
    const needsMobile = d.form !== 'contact';
    if (needsMobile || d.mobile) {
      if (!normaliseMobile(d.mobile)) {
        ctx.addIssue({
          code: 'custom',
          path: ['mobile'],
          message: 'Please enter a valid mobile number (10-digit Indian number, or include your country code).',
        });
      }
    }
    if (d.form === 'report' && !d.stock) ctx.addIssue({ code: 'custom', path: ['stock'], message: 'Missing stock.' });
    if (d.form === 'contact' && !d.message) ctx.addIssue({ code: 'custom', path: ['message'], message: 'Please enter your message.' });
  })
  .transform((d) => ({ ...d, mobile: d.mobile ? (normaliseMobile(d.mobile) ?? '') : '' }));

export type LeadInput = z.infer<typeof leadSchema>;

/** Flattens zod issues into { field: message } for the form UI. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    out[key] ??= issue.message;
  }
  return out;
}
