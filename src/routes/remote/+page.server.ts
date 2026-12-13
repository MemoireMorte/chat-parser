import { readFile } from 'fs/promises';
import { resolve } from 'path';
import type { Command } from '$lib/twitch/chatParser';

export async function load() {
	const commands: Command[] = JSON.parse(await readFile(resolve('data/commands.json'), 'utf-8'));
	const sounds = commands.filter((c) => c.type === 'sound' && c.enabled).map((c) => c.trigger);
	return { sounds };
}
