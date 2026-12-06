<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { enhance } from '$app/forms';
	import { Button } from '#lib/components/ui/button/index.ts';
	import type { LayoutData } from './$types';

	let {
		data,
		children
	}: {
		data: LayoutData & { user?: { name?: string | null } | null };
		children: Snippet;
	} = $props();
</script>

<div class="min-h-screen bg-background">
	<header class="border-b">
		<div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
			<a href={resolve('/(app)/dashboard')} class="text-lg font-semibold tracking-tight">
				Goals Tracker
			</a>

			<div class="flex items-center gap-4">
				<span class="text-sm text-muted-foreground">{data.user?.name ?? 'User'}</span>

				<form method="POST" action={resolve('/logout')} use:enhance>
					<Button type="submit" variant="outline" size="sm">Keluar</Button>
				</form>
			</div>
		</div>
	</header>

	<main class="mx-auto max-w-6xl px-4 py-6">
		{@render children()}
	</main>
</div>
