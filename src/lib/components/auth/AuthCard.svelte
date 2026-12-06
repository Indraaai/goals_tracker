<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as Card from '#lib/components/ui/card/index.ts';
	import * as Alert from '#lib/components/ui/alert/index.ts';
	import { Separator } from '#lib/components/ui/separator/index.ts';
	import GoogleButton from './GoogleButton.svelte';

	let {
		title,
		description,
		errorMessage,
		children,
		footer
	}: {
		title: string;
		description: string;
		errorMessage?: string | null;
		children: Snippet;
		footer: Snippet;
	} = $props();
</script>

<div class="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">
	<Card.Root class="w-full max-w-md shadow-lg">
		<Card.Header class="space-y-1 text-center">
			<Card.Title class="text-2xl font-bold tracking-tight">{title}</Card.Title>
			<Card.Description>{description}</Card.Description>
		</Card.Header>

		<Card.Content class="space-y-4">
			{#if errorMessage}
				<Alert.Root variant="destructive">
					<Alert.Description>{errorMessage}</Alert.Description>
				</Alert.Root>
			{/if}

			{@render children()}

			<div class="relative my-4 flex items-center">
				<Separator class="flex-1" />
				<span class="px-3 text-xs text-muted-foreground uppercase">Atau</span>
				<Separator class="flex-1" />
			</div>

			<GoogleButton />
		</Card.Content>

		<Card.Footer class="justify-center text-sm">
			{@render footer()}
		</Card.Footer>
	</Card.Root>
</div>
