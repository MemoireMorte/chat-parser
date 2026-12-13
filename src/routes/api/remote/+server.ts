import { json, error } from '@sveltejs/kit';
import { subscribe, broadcast } from '$lib/server/remote';

const KEEPALIVE_MS = 25_000;

/** Server-sent events stream the main page listens to */
export function GET({ request }) {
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
	if (!trigger || typeof trigger !== 'string') {
		throw error(400, 'Missing trigger');
	}
	return json({ ok: true, listeners: broadcast(trigger) });
}
