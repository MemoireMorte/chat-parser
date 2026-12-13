import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from '$lib/i18n';

export async function handle({ event, resolve }) {
	const cookie = event.cookies.get(LOCALE_COOKIE);
	event.locals.locale = isLocale(cookie) ? cookie : DEFAULT_LOCALE;
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', event.locals.locale)
	});
}
