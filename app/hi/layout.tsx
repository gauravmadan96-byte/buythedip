import { Noto_Sans_Devanagari } from 'next/font/google';

// Devanagari typeface for Hindi pages only; English pages never download it.
const hindi = Noto_Sans_Devanagari({ subsets: ['devanagari', 'latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-hi' });

export default function HindiLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="hi" className={`${hindi.variable} lang-hi`}>
      {children}
    </div>
  );
}
