<script lang="ts">
	import { Kanban, LayoutGrid, Target } from '@lucide/svelte';
	import * as Alert from '#lib/components/ui/alert/index.ts';
	import { Button } from '#lib/components/ui/button/index.ts';
	import * as Card from '#lib/components/ui/card/index.ts';
	import CreateGoalDialog from '#lib/components/goal/CreateGoalDialog.svelte';
	import GoalCard from '#lib/components/goal/GoalCard.svelte';
	import GoalKanbanBoard from '#lib/components/goal/GoalKanbanBoard.svelte';
	import GoalStats from '#lib/components/goal/GoalStats.svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let tab = $state<'active' | 'archived'>('active');
	let viewMode = $state<'grid' | 'kanban'>('grid');
	let dialogOpen = $state(false);

	let createError = $derived(form?.action === 'create' ? (form.message ?? null) : null);
	let actionError = $derived(
		form?.action && form.action !== 'create' ? (form.message ?? null) : null
	);
	let displayedGoals = $derived(tab === 'active' ? data.activeGoals : data.archivedGoals);
</script>

<svelte:head>
	<title>Dashboard — Goals Tracker</title>
</svelte:head>

<div class="space-y-6">
	<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Dashboard Target</h1>
			<p class="text-sm text-muted-foreground">
				Pantau progres harian dan kelola target yang sedang kamu kejar.
			</p>
		</div>

		<CreateGoalDialog bind:open={dialogOpen} errorMessage={createError} />
	</div>

	{#if actionError}
		<Alert.Root variant="destructive">
			<Alert.Description>{actionError}</Alert.Description>
		</Alert.Root>
	{/if}

	<GoalStats activeGoals={data.activeGoals} archivedCount={data.archivedGoals.length} />

	<div class="space-y-4">
		<div class="flex flex-wrap items-center justify-between gap-3">
			{#if viewMode === 'grid'}
				<div class="flex items-center gap-2">
					<Button
						variant={tab === 'active' ? 'default' : 'outline'}
						size="sm"
						onclick={() => (tab = 'active')}
					>
						Aktif ({data.activeGoals.length})
					</Button>
					<Button
						variant={tab === 'archived' ? 'default' : 'outline'}
						size="sm"
						onclick={() => (tab = 'archived')}
					>
						Arsip ({data.archivedGoals.length})
					</Button>
				</div>
			{:else}
				<p class="text-sm text-muted-foreground">Papan Kanban berdasarkan status target</p>
			{/if}

			<div class="flex items-center gap-1.5">
				<Button
					variant={viewMode === 'grid' ? 'default' : 'outline'}
					size="sm"
					onclick={() => (viewMode = 'grid')}
				>
					<LayoutGrid class="mr-1.5 size-3.5" />
					Grid
				</Button>
				<Button
					variant={viewMode === 'kanban' ? 'default' : 'outline'}
					size="sm"
					onclick={() => (viewMode = 'kanban')}
				>
					<Kanban class="mr-1.5 size-3.5" />
					Kanban
				</Button>
			</div>
		</div>

		{#if viewMode === 'kanban'}
			<GoalKanbanBoard
				activeGoals={data.activeGoals}
				completedGoals={data.completedGoals}
				archivedGoals={data.archivedGoals}
			/>
		{:else if displayedGoals.length === 0}
			<Card.Root class="border-dashed">
				<Card.Content class="flex flex-col items-center justify-center py-12 text-center">
					<div class="mb-4 flex size-12 items-center justify-center rounded-full bg-muted">
						<Target class="size-6 text-muted-foreground" />
					</div>
					<h2 class="text-base font-semibold">
						{tab === 'active' ? 'Belum ada target aktif' : 'Belum ada target di arsip'}
					</h2>
					<p class="mt-1 max-w-sm text-sm text-muted-foreground">
						{tab === 'active'
							? 'Mulai dengan membuat satu target yang jelas agar langkahmu lebih terarah.'
							: 'Target yang kamu arsipkan akan muncul di sini.'}
					</p>
					{#if tab === 'active'}
						<Button class="mt-5" size="sm" onclick={() => (dialogOpen = true)}>
							Buat Target Pertama
						</Button>
					{/if}
				</Card.Content>
			</Card.Root>
		{:else}
			<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each displayedGoals as item (item.id)}
					<GoalCard goal={item} />
				{/each}
			</div>
		{/if}
	</div>
</div>
