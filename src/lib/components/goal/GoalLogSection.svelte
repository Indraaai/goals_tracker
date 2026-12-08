<script lang="ts">
	import { enhance } from '$app/forms';
	import { AlertTriangle, ArrowRight, BookOpen, Trash2 } from '@lucide/svelte';
	import { Button } from '#lib/components/ui/button/index.ts';
	import * as Card from '#lib/components/ui/card/index.ts';
	import CreateLogDialog from '#lib/components/goal/CreateLogDialog.svelte';
	import type { GoalLog } from '#lib/server/domain/log/goal-log.entity.ts';

	let { logs }: { logs: GoalLog[] } = $props();

	function formatDate(date: Date | string): string {
		const d = typeof date === 'string' ? new Date(date) : date;
		return d.toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'short',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}
</script>

<div class="space-y-4">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div class="flex items-center gap-2">
			<BookOpen class="size-5 text-muted-foreground" />
			<h2 class="text-lg font-semibold">Jurnal Progres ({logs.length})</h2>
		</div>

		<CreateLogDialog />
	</div>

	{#if logs.length === 0}
		<Card.Root class="border-dashed">
			<Card.Content class="py-10 text-center">
				<p class="text-sm text-muted-foreground">
					Belum ada catatan progres. Klik tombol <strong>Catat Progres</strong> untuk menulis jurnal pertamamu!
				</p>
			</Card.Content>
		</Card.Root>
	{:else}
		<div class="space-y-3">
			{#each logs as entry (entry.id)}
				<Card.Root>
					<Card.Header class="pb-2">
						<div class="flex items-start justify-between gap-2">
							<span class="text-xs text-muted-foreground">{formatDate(entry.createdAt)}</span>
							<form method="POST" action="?/deleteLog" use:enhance>
								<input type="hidden" name="logId" value={entry.id} />
								<Button
									type="submit"
									variant="ghost"
									size="icon"
									class="size-7 text-muted-foreground hover:text-destructive"
									aria-label="Hapus catatan"
								>
									<Trash2 class="size-3.5" />
								</Button>
							</form>
						</div>
					</Card.Header>

					<Card.Content class="space-y-3">
						<p class="text-sm leading-relaxed whitespace-pre-line">{entry.note}</p>

						{#if entry.obstacle || entry.nextStep}
							<div class="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
								{#if entry.obstacle}
									<div
										class="flex items-start gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-xs"
									>
										<AlertTriangle class="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
										<div>
											<span class="font-medium">Hambatan:</span>
											<span class="text-muted-foreground">{entry.obstacle}</span>
										</div>
									</div>
								{/if}

								{#if entry.nextStep}
									<div
										class="flex items-start gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-xs"
									>
										<ArrowRight class="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
										<div>
											<span class="font-medium">Langkah berikutnya:</span>
											<span class="text-muted-foreground">{entry.nextStep}</span>
										</div>
									</div>
								{/if}
							</div>
						{/if}
					</Card.Content>
				</Card.Root>
			{/each}
		</div>
	{/if}
</div>
