'use client';

import { useEffect } from 'react';

/** Stores first-touch UTM parameters for this browser session; lead forms attach them. */
export function UtmCapture() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem('btd_utm')) return;
      const p = new URLSearchParams(window.location.search);
      const utmSource = p.get('utm_source') || (document.referrer && !document.referrer.includes(window.location.host) ? new URL(document.referrer).hostname : '');
      const utmCampaign = p.get('utm_campaign') || '';
      if (utmSource || utmCampaign) sessionStorage.setItem('btd_utm', JSON.stringify({ utmSource: utmSource.slice(0, 100), utmCampaign: utmCampaign.slice(0, 100) }));
    } catch {
      /* storage unavailable */
    }
  }, []);
  return null;
}
