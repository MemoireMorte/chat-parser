import { en, type MessageKey, type Messages } from './en';
import { fr } from './fr';

export const LOCALES = ['en', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** Name shown in the language picker, in its own language */
export const LOCALE_NAMES: Record<Locale, string> = { en: 'English', fr: 'Français' };

/** Cookie holding the chosen language, readable by the server so pages render directly in it */
export const LOCALE_COOKIE = 'lang';

const dictionaries: Record<Locale, Messages> = { en, fr };

export type { MessageKey };
export type Params = Record<string, string | number>;
/** Keys that have `_one` / `_other` plural forms, without the suffix */
export type PluralKey = { [K in MessageKey]: K extends `${infer Base}_one` ? Base : never }[MessageKey];

export function isLocale(value: unknown): value is Locale {
	return LOCALES.includes(value as Locale);
}

/** Translates a key for an explicit locale (usable on the server) */
export function translate(locale: Locale, key: MessageKey, params: Params = {}): string {
	const message = dictionaries[locale][key] ?? en[key];
	return message.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
}

/** Translates a plural key, picking `_one` or `_other` for `count` (also passed as `{count}`) */
export function translatePlural(locale: Locale, key: PluralKey, count: number, params: Params = {}): string {
	const form = new Intl.PluralRules(locale).select(count) === 'one' ? 'one' : 'other';
	return translate(locale, `${key}_${form}` as MessageKey, { count, ...params });
}
