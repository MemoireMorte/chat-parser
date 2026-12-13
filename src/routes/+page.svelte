<script lang="ts">
	import { browser } from '$app/environment';
	import { parseTokenFromHash, validateToken, getStoredAuth, storeAuth, clearAuth, type TwitchAuth } from '$lib/twitch/auth';
	import { type RuntimeCommand } from '$lib/twitch/chatParser';
	import ChatPanel from '$lib/components/ChatPanel.svelte';
	import CommandsPanel from '$lib/components/CommandsPanel.svelte';
	import MediaPanel from '$lib/components/MediaPanel.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	function uid(): string {
		return Date.now().toString(36) + Math.random().toString(36).slice(2);
	}

	const SOUND_EXTENSIONS = new Set(['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a', 'opus']);

	let { data } = $props();

	// --- Auth ---
	let auth = $state<TwitchAuth | null>(browser ? getStoredAuth() : null);

	if (browser) {
		const token = parseTokenFromHash(window.location.hash);
		if (token) {
			history.replaceState(null, '', window.location.pathname);
			validateToken(token).then((result) => {
				if (result) {
					auth = { token, ...result };
					storeAuth(auth);
				}
			});
		}
	}

	function logout() {
		clearAuth();
		auth = null;
	}

	// --- Shared state ---
	let commands = $state<RuntimeCommand[]>(data.commands.map((c) => ({ volume: 1, ...c, id: uid() })));
	let media = $state<string[]>(data.media);
	let ignored = $state<string[]>(data.ignored);
	let subSound = $state<string | null>(data.alerts.subSound);
	let subVolume = $state<number>(data.alerts.subVolume ?? 1);
	let subEnabled = $state<boolean>(data.alerts.subEnabled ?? true);
	let builtInEnabled = $state<boolean>(data.settings.commandsEnabled ?? true);
	let discordEnabled = $state<boolean>(data.settings.discordEnabled ?? true);

	let interacted = $state(false);

	const builtInCommand = $derived<RuntimeCommand>((() => {
		const eligible = commands.filter(c => c.enabled && c.permission === 'everyone');
		const messages = eligible.filter(c => c.type === 'message').map(c => `!${c.trigger}`);
		const sounds = eligible.filter(c => c.type === 'sound').map(c => `!${c.trigger}`);
		const parts: string[] = [];
		if (messages.length) parts.push(t('builtin.messages', { list: messages.join(', ') }));
		if (sounds.length) parts.push(t('builtin.sounds', { list: sounds.join(', ') }));
		return {
			id: '__built-in-commands__',
			trigger: 'commands',
			type: 'message',
			cooldown: 0,
			content: parts.join(' | ') || t('builtin.none'),
			enabled: builtInEnabled,
			permission: 'everyone',
		};
	})());

	// --- Remote (/remote page) ---
	const soundTriggers = $derived(commands.filter((c) => c.type === 'sound' && c.enabled).map((c) => c.trigger));

	$effect(() => {
		const source = new EventSource('/api/remote');
		source.onmessage = (e) => {
			const { trigger } = JSON.parse(e.data) as { trigger: string };
			const command = commands.find((c) => c.type === 'sound' && c.trigger === trigger);
			if (!command) return;
			const audio = new Audio(`/api/media/${encodeURIComponent(command.content)}`);
			audio.volume = command.volume ?? 1;
			audio.play();
		};
		return () => source.close();
	});

	function renameMedia(oldName: string, newName: string) {
		commands = commands.map((c) => c.content === oldName ? { ...c, content: newName } : c);
	}

	function addCommandFromMedia(filename: string) {
		const ext = filename.split('.').pop()?.toLowerCase() ?? '';
		const trigger = filename.replace(/\.[^.]+$/, '');
		commands = [...commands, {
			id: uid(),
			trigger,
			type: SOUND_EXTENSIONS.has(ext) ? 'sound' : 'message',
			cooldown: 0,
			content: filename,
			enabled: true,
			permission: 'everyone',
			volume: 1
		}];
	}
</script>

{#if !interacted}
	<div class="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-twitch bg-twitch-deeper px-6 py-3 font-mono text-sm">
		<span class="text-fg">{t('page.interactPrompt')}</span>
		<button
			class="rounded bg-twitch px-4 py-1.5 text-fg hover:bg-twitch-dark"
			onclick={() => interacted = true}
		>{t('page.interact')}</button>
	</div>
{/if}

<div class="grid h-screen grid-cols-3 divide-x divide-stroke font-mono">
	<ChatPanel {auth} commands={[builtInCommand, ...commands]} {ignored} hasDiscord={data.hasDiscord} bind:subSound bind:subVolume bind:subEnabled bind:discordEnabled {media} onLogout={logout} />
	<CommandsPanel bind:commands {builtInCommand} bind:builtInEnabled />
	<MediaPanel bind:media sounds={soundTriggers} onAddCommand={addCommandFromMedia} onRename={renameMedia} />
</div>
