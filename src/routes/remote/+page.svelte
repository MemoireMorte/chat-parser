<script lang="ts">
	import LanguageSelect from '$lib/components/LanguageSelect.svelte';
	import { t } from '$lib/i18n/locale.svelte';

	let { data } = $props();

	type Status = 'idle' | 'sent' | 'nobody' | 'error';

	let pressed = $state<string | null>(null);
	let status = $state<Status>('idle');
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	async function play(trigger: string) {
		pressed = trigger;
		clearTimeout(resetTimer);
		try {
			const res = await fetch('/api/remote', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ trigger })
			});
			if (!res.ok) {
				status = 'error';
			} else {
				const { listeners } = await res.json();
				status = listeners > 0 ? 'sent' : 'nobody';
			}
		} catch {
			status = 'error';
		}
		resetTimer = setTimeout(() => {
			pressed = null;
			status = 'idle';
		}, 1500);
	}
</script>

<svelte:head><title>{t('remote.title')} — Chat Parser</title></svelte:head>

<div class="flex min-h-dvh flex-col gap-4 p-4 font-mono select-none landscape:gap-3 landscape:py-3">
	<!-- One line when wide enough (landscape); on a narrow portrait screen the status drops below -->
	<header class="flex flex-wrap items-center gap-x-4 gap-y-1">
		<h1 class="text-lg font-bold text-twitch-light">{t('remote.title')}</h1>
		<p class="order-last min-h-5 w-full text-sm sm:order-none sm:w-auto sm:flex-1 {status === 'sent' ? 'text-success' : status === 'idle' ? 'text-fg-faint' : 'text-error'}">
			{#if status === 'sent'}
				{t('remote.sent', { trigger: pressed ?? '' })}
			{:else if status === 'nobody'}
				{t('remote.nobody')}
			{:else if status === 'error'}
				{t('remote.error')}
			{:else}
				{t('remote.idle')}
			{/if}
		</p>
		<div class="ml-auto">
			<LanguageSelect />
		</div>
	</header>

	{#if data.sounds.length === 0}
		<p class="text-sm text-fg-muted">{t('remote.empty')}</p>
	{:else}
		<!-- Columns follow the available width: 2 on a portrait phone, 5–6 in landscape, more on a tablet -->
		<div class="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-3">
			{#each data.sounds as trigger (trigger)}
				<button
					class="flex min-h-20 touch-manipulation items-center justify-center rounded-lg border px-3 py-2 text-base break-words transition-colors active:bg-twitch-dark landscape:min-h-14 {pressed === trigger ? 'border-twitch bg-twitch-deeper text-twitch-light' : 'border-stroke bg-surface text-fg'}"
					onclick={() => play(trigger)}
				>!{trigger}</button>
			{/each}
		</div>
	{/if}
</div>
