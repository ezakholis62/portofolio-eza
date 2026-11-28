import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { SiteProvider } from '@/lib/site';
import SmoothScroll from '@/components/SmoothScroll';

const grotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-grotesk',
  display: 'swap',
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono-jetbrains',
  display: 'swap',
});

const title = 'Reza Nur Kholis — X PPLG B · SMKN 2 Banjarmasin';
const description =
  'Portofolio Reza Nur Kholis, siswa kelas X PPLG B SMKN 2 Banjarmasin. Masih belajar membuat web dan game sederhana dengan Scratch, HTML, CSS, dan Next.js.';

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Reza Nur Kholis',
    'portofolio siswa',
    'PPLG',
    'SMKN 2 Banjarmasin',
    'Scratch',
    'web developer pemula',
    'kelas 10',
  ],
  authors: [{ name: 'Reza Nur Kholis' }],
  creator: 'Reza Nur Kholis',
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'id_ID',
    siteName: 'Reza Nur Kholis',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#07080a' },
    { media: '(prefers-color-scheme: light)', color: '#f4f1ea' },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('site-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);var l=localStorage.getItem('site-lang');if(l==='en'||l==='id'){document.documentElement.setAttribute('lang',l);}}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      data-theme="dark"
      suppressHydrationWarning
      className={`${grotesk.variable} ${serif.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteProvider>
          <SmoothScroll />
          <div className="grain" aria-hidden="true" />
          <div className="scroll-progress" aria-hidden="true" />
          {children}
        </SiteProvider>
      </body>
    </html>
  );
}
