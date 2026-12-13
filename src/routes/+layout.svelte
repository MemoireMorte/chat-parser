<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { initLocale } from '$lib/i18n/locale.svelte';

	let { data, children } = $props();

	// Language comes from the cookie read by hooks.server.ts; later changes go through setLocale()
	// svelte-ignore state_referenced_locally
	initLocale(data.locale);
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

{@render children()}
