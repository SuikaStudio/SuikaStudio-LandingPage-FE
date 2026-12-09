import type { Locale } from '@/types';
import { dictionaries, type Dictionary } from './dictionaries';

/** For server components: text is rendered at build time and never shipped as JS (design.md 14.4). */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
