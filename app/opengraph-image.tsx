import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

// Default 1200×630 social share image for every page.
export const alt = `${site.name}: Free Stock Analysis Tools & Stock Market Education`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#0a1f44',
          color: '#fff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="8" fill="#1b9c6b" />
            <path d="M6 11l6 10 4-4 10-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 8h5v5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, maxWidth: 980 }}>{site.tagline}</div>
          <div style={{ fontSize: 30, color: '#a9b4c8' }}>Free fundamental &amp; technical stock analysis · Stock market guides · Offline classes</div>
        </div>
        <div style={{ height: 8, width: 160, background: '#1b9c6b', borderRadius: 4 }} />
      </div>
    ),
    size,
  );
}
