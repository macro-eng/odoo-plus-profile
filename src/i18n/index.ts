/**
 * i18n/index.ts — Translation helper.
 * Usage in .astro files:
 *   import { getT } from '../i18n';
 *   const t = getT('ar');
 *   t.nav.requestDemo  // → 'اطلب عرضاً'
 */

import type { Locale, Translation } from './types';
import { ar } from './ar';
import { en } from './en';

const translations: Record<Locale, Translation> = { ar, en };

/**
 * Returns the translation object for the given locale.
 * Defaults to Arabic if an unknown locale is passed.
 */
export function getT(locale: string): Translation {
  return translations[(locale as Locale)] ?? translations.ar;
}

/**
 * Returns the opposite locale for the language switcher.
 */
export function getAlternateLang(locale: Locale): Locale {
  return locale === 'ar' ? 'en' : 'ar';
}

/**
 * Swaps /ar/ ↔ /en/ in the current pathname.
 * Used in language-switcher links.
 */
export function getAlternatePath(pathname: string, currentLocale: Locale): string {
  const next = getAlternateLang(currentLocale);
  return pathname.replace(new RegExp(`^/${currentLocale}`), `/${next}`);
}

/**
 * Resolves the copyright year token in footer.copyright.
 */
export function resolveCopyright(template: string): string {
  return template.replace('{year}', new Date().getFullYear().toString());
}

export type { Locale, Translation };
