'use client';

import React, { createContext, useContext } from 'react';
import { Locale } from '@/types';
import { LOCALE_COOKIE, localePath, stripLocale } from './locale';

interface LanguageContextType {
  locale: Locale;
  /** Goes to the same page in the given locale, keeping query and hash. */
  setLocale: (locale: Locale) => void;
}

/**
 * Switching language = going to the same page under the other locale's URL (design.md 14.5).
 * The cookie records the explicit choice for the Cloudflare worker (design.md 14.6).
 */
function switchLocale(next: Locale) {
  try {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors; the navigation below still switches the language.
  }
  const { pathname, search, hash } = window.location;
  // A full load is intended: the two locales use different root layouts (design.md 14.3), and the hash must survive.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`${localePath(next, stripLocale(pathname))}${search}${hash}`);
}

const LanguageContext = createContext<LanguageContextType>({
  locale: 'en',
  setLocale: () => {},
});

/**
 * The locale comes from the URL: each root layout passes its own (design.md 14.3).
 * Only the locale is shared here, not the dictionaries: server components read text with
 * `getDictionary`, client islands get their strings as props (design.md 14.4).
 */
export function LanguageProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <LanguageContext.Provider value={{ locale, setLocale: switchLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
