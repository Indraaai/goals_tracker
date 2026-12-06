<script lang="ts">
	import { resolve } from '$app/paths';
	import { enhance } from '$app/forms';
	import type { LayoutData } from './$types';

	let {
		data,
		children
	}: {
		data: LayoutData & { user?: { name?: string | null } | null };
		children: import('svelte').Snippet;
	} = $props();
</script>

<header style="display: flex; justify-content: space-between; padding: 1rem; background: #eee;">
	<a href={resolve('/dashboard')} style="font-weight: bold; text-decoration: none; color: black;">
		Goals Tracker
	</a>

	<div style="display: flex; gap: 1rem; align-items: center;">
		<!-- Tanda tanya (?) mencegah crash jika data.user belum ada -->
		<span>{data.user?.name ?? 'User'}</span>

		<form method="POST" action={resolve('/logout')} use:enhance>
			<button type="submit">Keluar</button>
		</form>
	</div>
</header>

<main style="padding: 1rem;">
	{@render children()}
</main>
