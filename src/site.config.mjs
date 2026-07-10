/**
 * Public site URL for absolute canonical + hreflang (set SITE_ORIGIN env or edit before go-live).
 * No trailing slash.
 */
export const SITE_ORIGIN = (process.env.SITE_ORIGIN || 'https://www.example.com').replace(
  /\/$/,
  ''
);

export const DEFAULT_LOCALE = 'en';

/** Locales with their own URL prefix. English stays at site root. */
export const LOCALES = ['en', 'de', 'ro', 'pl', 'ru', 'es'];

export const NON_EN_LOCALES = LOCALES.filter((l) => l !== 'en');

/** BCP 47 → display label for language switcher */
export const LOCALE_LABELS = {
  en: 'EN',
  de: 'DE',
  ro: 'RO',
  pl: 'PL',
  ru: 'RU',
  es: 'ES',
};
