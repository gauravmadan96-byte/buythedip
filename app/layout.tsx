import type { Metadata, Viewport } from 'next';
import { Onest } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/Footer';
import { GoogleTagManager, GoogleTagManagerNoScript } from '@/components/GoogleTagManager';
import { JsonLd } from '@/components/JsonLd';
import { CommandPalette } from '@/components/CommandPalette';
import { NavBar } from '@/components/NavBar';
import { AnnouncementBar } from '@/components/academy/AnnouncementBar';
import { MobileCtaBar } from '@/components/academy/MobileCtaBar';
import { SmoothScroll } from '@/components/SmoothScroll';
import { UtmCapture } from '@/components/UtmCapture';
import { RevealObserver } from '@/components/RevealObserver';
import { BackToTop } from '@/components/ux/BackToTop';
import { BrochureNudge } from '@/components/ux/BrochureNudge';
import { ScrollProgress } from '@/components/ux/ScrollProgress';
import { Spotlight } from '@/components/ux/Spotlight';
import { WhatsAppWidget } from '@/components/WhatsAppWidget';
import { organizationSchema, websiteSchema } from '@/lib/schema';
import { site } from '@/lib/site';

// Self-hosted at build time by next/font. One family, Onest: a clean modern grotesk
// that matches the brand template; weight does the work of hierarchy.
const onest = Onest({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} Academy: Learn Trading with Ritesh Agarwal`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  // Each page sets its own canonical via buildMetadata(); no default here,
  // so a page can never accidentally inherit the homepage canonical.
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: '#101C2C',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={onest.variable} suppressHydrationWarning>
      <head>
        {/* Marks the page ready for scroll-reveal before first paint; without JS everything stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
      </head>
      <body className="flex min-h-screen flex-col pb-[76px] font-sans sm:pb-0">
        <GoogleTagManagerNoScript />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <AnnouncementBar />
        <NavBar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppWidget />
        <MobileCtaBar />
        <BackToTop />
        <BrochureNudge />
        <CommandPalette />
        <UtmCapture />
        <SmoothScroll />
        <RevealObserver />
        <Spotlight />
        <ScrollProgress />
        <GoogleTagManager />
      </body>
    </html>
  );
}
