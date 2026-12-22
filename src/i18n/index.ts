import fr from './fr.json';
import fa from './fa.json';
import en from './en.json';

export const LOCALES = ['fr', 'fa', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'fr';
export const LOCALE_COOKIE = 'rozana_locale';

export type Dictionary = typeof fr;

// fa.json et en.json doivent avoir exactement la même forme que fr.json : TypeScript le vérifie ici.
const dictionaries: Record<Locale, Dictionary> = { fr, fa, en };

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'fa' ? 'rtl' : 'ltr';
}

/** Tag BCP-47 utilisé par Intl. Le calendrier grégorien est forcé pour l'instant ;
 *  le calendrier solaire persan s'ajoutera via `-u-ca-persian`. */
export function intlTag(locale: Locale, calendar: 'gregory' | 'persian' = 'gregory'): string {
  if (locale === 'fa') return `fa-IR-u-ca-${calendar}-nu-arabext`;
  return `${baseTag(locale)}-u-ca-${calendar}`;
}

/** Tag BCP-47 simple (nombres, dates courtes). L'anglais suit les conventions britanniques
 *  (jour/mois, semaine commençant le lundi), cohérentes avec le reste de l'application. */
export function baseTag(locale: Locale): string {
  return locale === 'fa' ? 'fa-IR' : locale === 'en' ? 'en-GB' : 'fr-FR';
}

type Join<K, P> = K extends string ? (P extends string ? `${K}.${P}` : never) : never;
type Paths<T> = T extends readonly unknown[]
  ? never
  : T extends object
    ? { [K in keyof T & string]: T[K] extends string ? K : Join<K, Paths<T[K]>> }[keyof T & string]
    : never;

export type TranslationKey = Paths<Dictionary>;

function lookup(dict: Dictionary, key: string): unknown {
  return key.split('.').reduce<unknown>((node, part) => {
    if (node && typeof node === 'object') return (node as Record<string, unknown>)[part];
    return undefined;
  }, dict);
}

type TFn = (key: TranslationKey, params?: Record<string, string | number>) => string;
const cache = new Map<Locale, TFn>();

/** Fonction de traduction typée pour une langue (même instance à chaque appel : stable pour React). */
export function useTranslations(locale: Locale): TFn {
  const hit = cache.get(locale);
  if (hit) return hit;
  const t = makeT(locale);
  cache.set(locale, t);
  return t;
}

function makeT(locale: Locale): TFn {
  const dict = dictionaries[locale];
  return function t(key: TranslationKey, params?: Record<string, string | number>): string {
    const raw = lookup(dict, key) ?? lookup(dictionaries[DEFAULT_LOCALE], key);
    if (typeof raw !== 'string') return key;
    if (!params) return raw;
    return raw.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));
  };
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
