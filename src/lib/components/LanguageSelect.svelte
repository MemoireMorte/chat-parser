<script lang="ts">
	import { LOCALES, LOCALE_NAMES, isLocale } from '$lib/i18n';
	import { getLocale, setLocale, t } from '$lib/i18n/locale.svelte';
</script>

<select
	class="rounded border border-stroke bg-surface-raised px-2 py-1 text-sm text-fg-muted focus:border-twitch focus:outline-none"
	aria-label={t('lang.label')}
	title={t('lang.label')}
	value={getLocale()}
	onchange={(e) => isLocale(e.currentTarget.value) && setLocale(e.currentTarget.value)}
>
	{#each LOCALES as locale (locale)}
		<option value={locale}>{LOCALE_NAMES[locale]}</option>
	{/each}
</select>
