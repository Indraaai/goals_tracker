<script lang="ts">
	import { Archive, CalendarClock, Target } from '@lucide/svelte';
	import * as Card from '#lib/components/ui/card/index.ts';
	import type { Goal } from '#lib/server/domain/goal/goal.entity.ts';

	let {
		activeGoals,
		archivedCount
	}: {
		activeGoals: Goal[];
		archivedCount: number;
	} = $props();

	let nearestTarget = $derived.by(() => {
		const dated = activeGoals
			.filter((g) => Boolean(g.targetDate))
			.sort((a, b) => (a.targetDate ?? '').localeCompare(b.targetDate ?? ''));
		return dated[0]?.targetDate ?? null;
	});
</script>

<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
	<Card.Root>
		<Card.Header class="flex flex-row items-center justify-between space-y-0 pb-2">
			<Card.Title class="text-sm font-medium">Target Aktif</Card.Title>
			<Target class="size-4 text-muted-foreground" />
		</Card.Header>
		<Card.Content>
			<div class="text-2xl font-bold">{activeGoals.length}</div>
			<p class="text-xs text-muted-foreground">Sedang dikerjakan saat ini</p>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header class="flex flex-row items-center justify-between space-y-0 pb-2">
			<Card.Title class="text-sm font-medium">Tenggat Terdekat</Card.Title>
			<CalendarClock class="size-4 text-muted-foreground" />
		</Card.Header>
		<Card.Content>
			<div class="text-2xl font-bold">{nearestTarget ?? '—'}</div>
			<p class="text-xs text-muted-foreground">
				{nearestTarget ? 'Target tanggal paling dekat' : 'Belum ada tanggal target'}
			</p>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header class="flex flex-row items-center justify-between space-y-0 pb-2">
			<Card.Title class="text-sm font-medium">Diarsipkan</Card.Title>
			<Archive class="size-4 text-muted-foreground" />
		</Card.Header>
		<Card.Content>
			<div class="text-2xl font-bold">{archivedCount}</div>
			<p class="text-xs text-muted-foreground">Target yang disimpan di arsip</p>
		</Card.Content>
	</Card.Root>
</div>
