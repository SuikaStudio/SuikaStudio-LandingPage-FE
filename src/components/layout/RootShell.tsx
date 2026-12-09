import type { Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { Locale } from '@/types';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { LOCALE_COOKIE } from '@/i18n/locale';
import { siteJsonLd } from '@/i18n/seo';
import '@/app/globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const rootViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#121317' },
  ],
};

/**
 * Runs before paint:
 * 1. applies the saved/system theme (no flash),
 * 2. moves a language choice saved by the old localStorage-based switcher into the cookie the
 *    Cloudflare worker reads (design.md 14.5), once.
 */
const headScript = `
try {
  var s = localStorage.getItem('suika_theme');
  var p = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var d = document.documentElement;
  if (s === 'dark' || (!s && p)) { d.classList.add('dark'); d.setAttribute('data-theme', 'dark'); }
  else { d.classList.remove('dark'); d.setAttribute('data-theme', 'light'); }
} catch (_) {}
try {
  var l = localStorage.getItem('${LOCALE_COOKIE}');
  if (l) {
    if ((l === 'id' || l === 'en') && document.cookie.indexOf('${LOCALE_COOKIE}=') < 0) {
      document.cookie = '${LOCALE_COOKIE}=' + l + '; path=/; max-age=31536000; SameSite=Lax';
    }
    localStorage.removeItem('${LOCALE_COOKIE}');
  }
} catch (_) {}
`;

/** The <html> shell shared by the (en) and (id) root layouts (design.md 14.3). */
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* App Router root <head>; the rule targets the Pages Router and fires here only because this is not a layout file. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(locale)) }} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-fg transition-colors">
        <LanguageProvider locale={locale}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
