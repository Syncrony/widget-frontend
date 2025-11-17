<script lang="ts">
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { api } from '$lib/api';

	// State
	let data = $state<any>(null);
	let loading = $state(true);
	let error = $state<string | null>(null);

	// Derived values from URL
	const token = $derived($page.url.searchParams.get('token'));
	const itemId = $derived($page.params.id);
	const widgetType = $derived($page.params.type);

	// Fetch widget data on mount
	onMount(async () => {
		if (!token) {
			error = 'Missing authentication token';
			loading = false;
			return;
		}

		try {
			const response = await api.get(`/api/widgets/${widgetType}/${itemId}`, token);

			if (!response.ok) {
				throw new Error('Failed to fetch widget data');
			}

			data = await response.json();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Unknown error occurred';
		} finally {
			loading = false;
		}
	});
</script>

<div class="container mx-auto p-4 max-w-4xl">
	{#if loading}
		<div class="flex items-center justify-center p-8">
			<div class="text-gray-600">Loading widget...</div>
		</div>
	{:else if error}
		<div class="bg-red-50 border border-red-200 rounded-lg p-4">
			<h2 class="text-red-800 font-semibold mb-2">Error</h2>
			<p class="text-red-600">{error}</p>
		</div>
	{:else if data}
		<div class="bg-white rounded-lg shadow-sm border p-6">
			<h1 class="text-2xl font-bold mb-4 capitalize">{widgetType} Widget</h1>
			<p class="text-gray-600 mb-4">Item ID: {itemId}</p>

			<!-- TODO: Add your widget-specific UI here -->
			<div class="bg-gray-50 p-4 rounded">
				<p class="text-sm text-gray-600 mb-2">Widget Data:</p>
				<pre class="text-xs overflow-auto">{JSON.stringify(data, null, 2)}</pre>
			</div>

			<div class="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
				<p class="text-sm text-blue-800">
					<strong>Template Info:</strong> This is a template widget page. Replace this content with
					your custom widget UI.
				</p>
			</div>
		</div>
	{/if}
</div>
