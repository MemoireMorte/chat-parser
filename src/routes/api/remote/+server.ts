import { json, error } from '@sveltejs/kit';
import { readFile } from 'fs/promises';
import { resolve } from 'path';
import { subscribe, broadcast } from '$lib/server/remote';
import type { Command } from '$lib/twitch/chatParser';

const KEEPALIVE_MS = 25_000;

/** Relays a sound trigger to the main pages, rejecting triggers that aren't an enabled sound command */
async function play(trigger: unknown) {
	if (!trigger || typeof trigger !== 'string') {
		throw error(400, 'Missing trigger');
	}
	const commands: Command[] = JSON.parse(await readFile(resolve('data/commands.json'), 'utf-8'));
	const sounds = commands.filter((c) => c.type === 'sound' && c.enabled).map((c) => c.trigger);
	if (!sounds.includes(trigger)) {
		throw error(404, `Unknown sound command "${trigger}". Available: ${sounds.join(', ')}`);
	}
	return json({ ok: true, listeners: broadcast(trigger) });
}

/**
 * `?play=<trigger>` plays a sound (for Stream Deck "Website" actions, which can only send GET).
 * Without it, opens the server-sent events stream the main page listens to.
 */
export function GET({ request, url }) {
	if (url.searchParams.has('play')) {
		return play(url.searchParams.get('play'));
	}

	const encoder = new TextEncoder();
	let cleanup = () => {};

	const stream = new ReadableStream({
		start(controller) {
			const send = (chunk: string) => controller.enqueue(encoder.encode(chunk));
			const unsubscribe = subscribe((trigger) => send(`data: ${JSON.stringify({ trigger })}\n\n`));
			// Comment lines keep the connection open through proxies
			const keepalive = setInterval(() => send(': keepalive\n\n'), KEEPALIVE_MS);
			cleanup = () => {
				clearInterval(keepalive);
				unsubscribe();
			};
			request.signal.addEventListener('abort', () => {
				cleanup();
				try {
					controller.close();
				} catch {
					// Already closed by cancel()
				}
			});
			send(': connected\n\n');
		},
		cancel() {
			cleanup();
		}
	});

	return new Response(stream, {
		headers: {
			'Content-Type': 'text/event-stream',
			'Cache-Control': 'no-cache',
			Connection: 'keep-alive'
		}
	});
}

/** Called by the remote page to play a sound on the main page */
export async function POST({ request }) {
	const { trigger } = await request.json();
	return play(trigger);
}
