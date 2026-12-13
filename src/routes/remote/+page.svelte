<script lang="ts">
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

<svelte:head><title>Sons — Chat Parser</title></svelte:head>

<div class="flex min-h-dvh flex-col gap-4 p-4 font-mono select-none landscape:gap-3 landscape:py-3">
	<header class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
		<h1 class="text-lg font-bold text-twitch-light">Sons</h1>
		<p class="min-h-5 text-sm {status === 'sent' ? 'text-success' : status === 'idle' ? 'text-fg-faint' : 'text-error'}">
			{#if status === 'sent'}
				!{pressed} envoyé
			{:else if status === 'nobody'}
				La page principale n'est pas ouverte
			{:else if status === 'error'}
				Échec de l'envoi
			{:else}
				Appuie sur un son pour le jouer
			{/if}
		</p>
	</header>

	{#if data.sounds.length === 0}
		<p class="text-sm text-fg-muted">Aucune commande son activée.</p>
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
