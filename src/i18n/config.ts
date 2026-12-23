export const locales = ['en', 'sq', 'fr', 'it', 'de', 'ru', 'he'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  sq: 'Shqip',
  fr: 'Français',
  it: 'Italiano',
  de: 'Deutsch',
  ru: 'Русский',
  he: 'עברית'
};

export const rtlLocales: Locale[] = ['he'];

export function isRtl(locale: Locale) {
  return rtlLocales.includes(locale);
}

export function localizedPath(locale: Locale, path = '') {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}
