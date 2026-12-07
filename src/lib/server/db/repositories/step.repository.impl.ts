import { asc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { step } from '#lib/server/db/goals.schema.ts';
import { NotFoundError } from '#lib/server/domain/goal/goal.errors.ts';
import type {
	CreateStepInput,
	StepRepository,
	UpdateStepInput
} from '#lib/server/domain/step/step.repository.ts';
import type { Step } from '#lib/server/domain/step/step.entity.ts';

export class DrizzleStepRepository implements StepRepository {
	async findById(id: string): Promise<Step | null> {
		const [row] = await db.select().from(step).where(eq(step.id, id)).limit(1);
		return row ?? null;
	}

	async listByMilestone(milestoneId: string): Promise<Step[]> {
		return db
			.select()
			.from(step)
			.where(eq(step.milestoneId, milestoneId))
			.orderBy(asc(step.sortOrder), asc(step.createdAt));
	}

	async create(input: CreateStepInput): Promise<Step> {
		const [row] = await db
			.insert(step)
			.values({
				milestoneId: input.milestoneId,
				title: input.title,
				sortOrder: input.sortOrder ?? 0
			})
			.returning();

		return row;
	}

	async update(id: string, patch: UpdateStepInput): Promise<Step> {
		const [row] = await db
			.update(step)
			.set({
				...patch,
				completedAt: patch.isDone === undefined ? undefined : patch.isDone ? new Date() : null
			})
			.where(eq(step.id, id))
			.returning();

		if (!row) throw new NotFoundError('Langkah tidak ditemukan');
		return row;
	}

	async toggleDone(id: string, isDone: boolean): Promise<Step> {
		const [row] = await db
			.update(step)
			.set({
				isDone,
				completedAt: isDone ? new Date() : null
			})
			.where(eq(step.id, id))
			.returning();

		if (!row) throw new NotFoundError('Langkah tidak ditemukan');
		return row;
	}

	async delete(id: string): Promise<void> {
		await db.delete(step).where(eq(step.id, id));
	}
}
