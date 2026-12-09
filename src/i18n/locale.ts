import type { Locale } from '@/types';

/** URL-based locales (design.md 14.2): English lives at the unprefixed paths, Indonesian under /id. */
export const LOCALES: readonly Locale[] = ['en', 'id'];
export const DEFAULT_LOCALE: Locale = 'en';

/** Cookie read by the Cloudflare worker (design.md 14.6) to remember an explicit language choice. */
export const LOCALE_COOKIE = 'suika_locale';

/** Path of `path` (a locale-neutral path such as "/" or "/privacy-policy") in the given locale. */
export function localePath(locale: Locale, path: string = '/'): string {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? '/id' : `/id${path}`;
}

/** Locale-neutral path of a pathname: "/id/privacy-policy" -> "/privacy-policy", "/id" -> "/". */
export function stripLocale(pathname: string): string {
  if (pathname === '/id' || pathname === '/id/') return '/';
  if (pathname.startsWith('/id/')) return pathname.slice(3);
  return pathname || '/';
}

/** Metadata alternates for a locale-neutral path: canonical in its own locale, hreflang for both, x-default English. */
export function alternatesFor(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: {
      en: localePath('en', path),
      id: localePath('id', path),
      'x-default': localePath('en', path),
    },
  };
}
