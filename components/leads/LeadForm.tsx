'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { EMAIL_RE, EXPERIENCE_LEVELS, INTERESTS, NAME_RE, normaliseMobile, type FormType } from '@/lib/leads/constants';
import { cn } from '@/lib/utils';

type Success = { leadId: string; downloadUrl?: string };

const STORAGE_KEY = 'btd_contact';
const UTM_KEY = 'btd_utm';

/** Reads first-touch UTM params captured by <UtmCapture />. */
function readUtm(): { utmSource?: string; utmCampaign?: string } {
  try {
    return JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}');
  } catch {
    return {};
  }
}

/**
 * One form component for all lead types:
 *  - report: name, mobile, email, interest (+ stock) → returns PDF link
 *  - enquiry: name, mobile, email, experience, message
 *  - contact: name, email, mobile (optional), message
 * Client-side validation mirrors the server; the server is the source of truth.
 */
export function LeadForm({
  form,
  stock,
  defaultInterest,
  submitLabel,
  onSuccess,
  compact = false,
}: {
  form: FormType;
  stock?: string;
  defaultInterest?: (typeof INTERESTS)[number];
  submitLabel?: string;
  onSuccess?: (r: Success) => void;
  /** Quick callback: name + mobile only (enquiry form). */
  compact?: boolean;
}) {
  const id = useId();
  const pathname = usePathname() || '/';
  const [values, setValues] = useState({
    name: '',
    mobile: '',
    email: '',
    interest: defaultInterest ?? '',
    experience: '',
    message: '',
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const renderedAt = useRef(0); // set on mount; used as a bot time-trap
  const idempotencyKey = useRef<string>('');

  // Prefill contact details saved from a previous submission (this browser only).
  useEffect(() => {
    renderedAt.current = Date.now();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      // localStorage only exists in the browser, so prefilling must happen after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues((v) => ({
        ...v,
        name: saved.name || '',
        mobile: saved.mobile || '',
        email: saved.email || '',
      }));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: '' }));
  };

  function validate() {
    const e: Record<string, string> = {};
    if (!NAME_RE.test(values.name.trim())) e.name = 'Please enter your full name.';
    if ((form !== 'enquiry' || values.email.trim()) && !EMAIL_RE.test(values.email.trim())) e.email = 'Please enter a valid email address.';
    if ((form !== 'contact' || values.mobile.trim()) && !normaliseMobile(values.mobile))
      e.mobile = 'Enter a 10-digit mobile number, or include your country code.';
    if (form === 'contact' && values.message.trim().length < 5) e.message = 'Please enter your message.';
    if (!consent) e.consent = 'Please agree to continue.';
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === 'submitting') return; // prevent double submit
    const e = validate();
    setErrors(e);
    if (Object.values(e).some(Boolean)) return;

    setStatus('submitting');
    setMessage('');
    idempotencyKey.current ||= crypto.randomUUID();
    const fd = new FormData(ev.currentTarget);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form,
          ...values,
          stock: stock ?? '',
          pagePath: pathname,
          consent,
          website: fd.get('website') ?? '',
          renderedAt: renderedAt.current,
          idempotencyKey: idempotencyKey.current,
          ...readUtm(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.fields) setErrors(data.fields);
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            name: values.name,
            mobile: values.mobile,
            email: values.email,
          }),
        );
      } catch {
        /* ignore */
      }
      track({
        event: 'lead_form_submit',
        form,
        interest: values.interest || undefined,
        ticker: stock,
      });
      if (form === 'enquiry') track({ event: 'offline_enquiry', source: pathname });
      if (form === 'brochure') track({ event: 'brochure_download', source: pathname });
      setStatus('done');
      onSuccess?.({ leadId: data.leadId, downloadUrl: data.downloadUrl });
    } catch (err) {
      setStatus('error');
      setMessage((err as Error).message);
      idempotencyKey.current = ''; // allow a genuine retry
    }
  }

  if (status === 'done' && form !== 'report' && form !== 'brochure') {
    return (
      <div role="status" className="rounded-xl border border-sea/40 bg-sea/10 p-6">
        <p className="text-lg font-semibold text-white">Thank you, {values.name.split(' ')[0]}!</p>
        <p className="mt-2 text-sm text-ink-muted">
          {form === 'enquiry'
            ? 'Thanks! Our team will call or WhatsApp you shortly with the next demo slot and batch details.'
            : 'Your message has been sent. We’ll reply to you by email.'}
        </p>
      </div>
    );
  }

  const field =
    'mt-1.5 block w-full rounded-lg border bg-navy-950 px-3.5 py-2.5 text-white placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-sea/50';
  const border = (k: string) => (errors[k] ? 'border-red-400' : 'border-navy-700 focus:border-sea');
  const label = 'block text-sm font-medium text-ink-muted';
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1 text-xs text-red-300">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: string) => ({
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* Honeypot: hidden from people, bots tend to fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor={`${id}-name`} className={label}>
          Full name <span className="text-red-300">*</span>
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={set('name')}
          className={cn(field, border('name'))}
          {...aria('name')}
        />
        {err('name')}
      </div>

      <div className={cn('grid gap-4', !compact && 'sm:grid-cols-2')}>
        <div>
          <label htmlFor={`${id}-mobile`} className={label}>
            Mobile number {form !== 'contact' && <span className="text-red-300">*</span>}
          </label>
          <input
            id={`${id}-mobile`}
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            value={values.mobile}
            onChange={set('mobile')}
            className={cn(field, border('mobile'))}
            {...aria('mobile')}
          />
          {err('mobile')}
        </div>
        {!compact && (
          <div>
            <label htmlFor={`${id}-email`} className={label}>
              Email address {form === 'enquiry' ? <span className="text-ink-subtle">(optional)</span> : <span className="text-red-300">*</span>}
            </label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={set('email')}
              className={cn(field, border('email'))}
              {...aria('email')}
            />
            {err('email')}
          </div>
        )}
      </div>

      {form === 'report' && (
        <div>
          <label htmlFor={`${id}-interest`} className={label}>
            I’m interested in <span className="text-ink-subtle">(optional)</span>
          </label>
          <select id={`${id}-interest`} value={values.interest} onChange={set('interest')} className={cn(field, border('interest'))}>
            <option value="">Select an option</option>
            {INTERESTS.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
      )}

      {form === 'enquiry' && !compact && (
        <div>
          <label htmlFor={`${id}-experience`} className={label}>
            Your experience <span className="text-ink-subtle">(optional)</span>
          </label>
          <select id={`${id}-experience`} value={values.experience} onChange={set('experience')} className={cn(field, border('experience'))}>
            <option value="">Select an option</option>
            {EXPERIENCE_LEVELS.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
      )}

      {form !== 'report' && form !== 'brochure' && !compact && (
        <div>
          <label htmlFor={`${id}-message`} className={label}>
            {form === 'contact' ? (
              <>
                Message <span className="text-red-300">*</span>
              </>
            ) : (
              <>
                Preferred batch timing or questions <span className="text-ink-subtle">(optional)</span>
              </>
            )}
          </label>
          <textarea
            id={`${id}-message`}
            rows={4}
            maxLength={1500}
            value={values.message}
            onChange={set('message')}
            className={cn(field, border('message'))}
            {...aria('message')}
          />
          {err('message')}
        </div>
      )}

      <div>
        <label className="flex items-start gap-3 text-sm text-ink-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) setErrors((er) => ({ ...er, consent: '' }));
            }}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-navy-700 bg-navy-950 accent-sea"
            {...aria('consent')}
          />
          <span>
            I agree to the{' '}
            <Link href="/privacy-policy" className="text-sea-light underline" target="_blank">
              privacy policy
            </Link>{' '}
            and to be contacted by phone, WhatsApp or email about my request.
          </span>
        </label>
        {err('consent')}
      </div>

      {status === 'error' && message && (
        <p role="alert" className="rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-sea px-6 font-semibold text-navy-950 transition-colors hover:bg-sea-dark disabled:cursor-wait disabled:opacity-70"
      >
        {status === 'submitting' && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />}
        {status === 'submitting' ? 'Submitting…' : (submitLabel ?? 'Submit')}
      </button>
    </form>
  );
}
