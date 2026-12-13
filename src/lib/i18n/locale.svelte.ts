import {
	DEFAULT_LOCALE,
	LOCALE_COOKIE,
	translate,
	translatePlural,
	type Locale,
	type MessageKey,
	type Params,
	type PluralKey
} from './index';

/**
 * Current UI language. Module-level state is shared by all requests during SSR; that's fine here because
 * the root layout sets it synchronously before rendering, and this is a single-user app.
 */
let current = $state<Locale>(DEFAULT_LOCALE);

export function getLocale(): Locale {
	return current;
}

/** Sets the language from the server-read cookie, before the first render */
export function initLocale(locale: Locale) {
	current = locale;
}

/** Changes the language and remembers it for a year */
export function setLocale(locale: Locale) {
	current = locale;
	document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
	document.documentElement.lang = locale;
}

/** Reactive translation: re-renders when the language changes */
export function t(key: MessageKey, params?: Params): string {
	return translate(current, key, params);
}

/** Reactive plural translation */
export function tp(key: PluralKey, count: number, params?: Params): string {
	return translatePlural(current, key, count, params);
}
