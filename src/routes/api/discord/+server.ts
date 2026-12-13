import { json, error } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { DEFAULT_LOCALE, isLocale, translate } from '$lib/i18n';

export async function POST({ request }) {
	const { url, username, message, locale } = await request.json();

	if (!url || typeof url !== 'string') {
		throw error(400, 'Missing url');
	}

	const context = message && typeof message === 'string' ? `\n> ${message}` : '';

	const res = await fetch(env.DISCORD_WEBHOOK_URL, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			content: translate(isLocale(locale) ? locale : DEFAULT_LOCALE, 'discord.sharedLink', { username }) + context
		})
	});

	if (!res.ok) {
		throw error(502, 'Discord webhook failed');
	}

	return json({ ok: true });
}
