<script lang="ts">
	import { page } from '$app/state';
	import { t } from '$lib/i18n/locale.svelte';

	interface Props {
		/** Triggers of the enabled sound commands */
		sounds: string[];
	}

	let { sounds }: Props = $props();

	let dialog = $state<HTMLDialogElement>();
	let copied = $state<string | null>(null);

	const origin = $derived(page.url.origin);
	const isLocalhost = $derived(['localhost', '127.0.0.1', '[::1]'].includes(page.url.hostname));

	/** navigator.clipboard only exists on HTTPS/localhost, so fall back to selecting the input on a plain-HTTP LAN address */
	async function copy(text: string, input: HTMLInputElement) {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			input.select();
			document.execCommand('copy');
		}
		copied = text;
		setTimeout(() => {
			if (copied === text) copied = null;
		}, 1500);
	}
</script>

{#snippet urlField(url: string)}
	<div class="flex items-center gap-2">
		<input
			readonly
			value={url}
			class="min-w-0 flex-1 rounded border border-stroke bg-surface-raised px-2 py-1 text-xs text-fg"
			onfocus={(e) => e.currentTarget.select()}
		/>
		<button
			class="shrink-0 rounded border border-stroke px-2 py-1 text-xs {copied === url ? 'border-success text-success' : 'text-fg-muted hover:border-twitch hover:text-fg'}"
			onclick={(e) => copy(url, e.currentTarget.previousElementSibling as HTMLInputElement)}
		>{copied === url ? t('remoteHelp.copied') : t('remoteHelp.copy')}</button>
	</div>
{/snippet}

<button
	class="rounded border border-stroke px-3 py-1 text-sm text-fg-muted hover:border-twitch hover:text-fg"
	onclick={() => dialog?.showModal()}
>{t('remoteHelp.button')}</button>

<dialog
	bind:this={dialog}
	class="m-auto w-full max-w-xl rounded-lg border border-stroke bg-surface p-0 font-mono text-fg backdrop:bg-black/60"
	onclick={(e) => e.target === dialog && dialog.close()}
>
	<div class="flex max-h-[85vh] flex-col gap-5 overflow-y-auto p-6">
		<div class="flex items-center justify-between">
			<h2 class="text-lg font-bold text-twitch-light">{t('remoteHelp.title')}</h2>
			<button class="text-fg-faint hover:text-fg" title={t('common.close')} onclick={() => dialog?.close()}>✕</button>
		</div>

		<p class="text-sm text-fg-muted">{t('remoteHelp.intro')}</p>

		{#if isLocalhost}
			<p class="rounded border border-error px-3 py-2 text-xs text-error">
				{t('remoteHelp.localhost', { host: page.url.hostname })}
			</p>
		{/if}

		<section class="flex flex-col gap-2">
			<h3 class="text-xs font-semibold uppercase tracking-wide text-fg-muted">{t('remoteHelp.phone')}</h3>
			<p class="text-sm text-fg-muted">{t('remoteHelp.phoneHelp')}</p>
			{@render urlField(`${origin}/remote`)}
		</section>

		<section class="flex flex-col gap-2">
			<h3 class="text-xs font-semibold uppercase tracking-wide text-fg-muted">{t('remoteHelp.streamDeck')}</h3>
			<ol class="list-decimal space-y-1 pl-5 text-sm text-fg-muted">
				<li>{t('remoteHelp.step1')}</li>
				<li>{t('remoteHelp.step2')}</li>
				<li>{t('remoteHelp.step3')}</li>
				<li>{t('remoteHelp.step4')}</li>
			</ol>
			{#if sounds.length === 0}
				<p class="text-sm text-fg-faint">{t('remoteHelp.noSounds')}</p>
			{:else}
				<div class="flex flex-col gap-2">
					{#each sounds as trigger (trigger)}
						<div class="flex flex-col gap-1">
							<span class="text-xs text-twitch-light">!{trigger}</span>
							{@render urlField(`${origin}/api/remote?play=${encodeURIComponent(trigger)}`)}
						</div>
					{/each}
				</div>
			{/if}
			<p class="text-xs text-fg-faint">{t('remoteHelp.footer')}</p>
		</section>
	</div>
</dialog>
