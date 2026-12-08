import en from './en.json';
import fr from './fr.json';

export const locales = ['en', 'fr'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';

export const dictionaries = { en, fr } as const;
export type Dict = typeof en;

export const localeNames: Record<Lang, string> = { en: 'English', fr: 'Français' };
export const htmlLang: Record<Lang, string> = { en: 'en', fr: 'fr' };
export const ogLocale: Record<Lang, string> = { en: 'en_GB', fr: 'fr_FR' };

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

/** Replace {placeholders} in a string. */
export function fmt(str: string, vars: Record<string, string | number> = {}): string {
  return str.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export function useTranslations(lang: Lang) {
  return dictionaries[lang] as Dict;
}

/** Build a localized, root-relative URL: url('fr', 'catalog') -> /fr/catalog */
export function url(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}` : `/${lang}/`;
}

/** Swap the locale segment of a pathname. */
export function switchLangPath(pathname: string, to: Lang): string {
  const parts = pathname.split('/');
  if (isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join('/') || `/${to}/`;
}

const priceFormatters: Record<Lang, Intl.NumberFormat> = {
  en: new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }),
  fr: new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }),
};
export function formatPrice(lang: Lang, value: number): string {
  return priceFormatters[lang].format(value);
}

export function formatDate(lang: Lang, iso: string): string {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' }).format(new Date(iso));
}

export function langStaticPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}
