/**
 * Analytics events pushed to the GTM dataLayer. In GTM, create a
 * Custom Event trigger per event name and forward it to GA4.
 */

export type AnalyticsEvent =
  | { event: 'stock_search'; search_term: string; tool: 'fundamental' | 'technical' }
  | { event: 'pdf_download_click'; ticker: string }
  | { event: 'lead_form_submit'; form: 'report' | 'contact' | 'enquiry' | 'brochure'; interest?: string; ticker?: string }
  | { event: 'whatsapp_click'; page: string }
  | { event: 'offline_enquiry'; source: string }
  | { event: 'brochure_download'; source: string };

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(payload: AnalyticsEvent) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}
