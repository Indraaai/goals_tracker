import { and, desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { goal } from '#lib/server/db/goals.schema.ts';
import { NotFoundError } from '#lib/server/domain/goal/goal.errors.ts';
import type {
	CreateGoalInput,
	GoalRepository,
	UpdateGoalInput
} from '#lib/server/domain/goal/goal.repository.ts';
import type { Goal, GoalDetails, GoalStatus } from '#lib/server/domain/goal/goal.entity.ts';

export class DrizzleGoalRepository implements GoalRepository {
	async findByIdForUser(id: string, userId: string): Promise<Goal | null> {
		const [row] = await db
			.select()
			.from(goal)
			.where(and(eq(goal.id, id), eq(goal.userId, userId)))
			.limit(1);
		return row ?? null;
	}

	async listActiveByUser(userId: string): Promise<Goal[]> {
		return db
			.select()
			.from(goal)
			.where(and(eq(goal.userId, userId), eq(goal.status, 'active')))
			.orderBy(desc(goal.createdAt));
	}

	async listArchivedByUser(userId: string): Promise<Goal[]> {
		return db
			.select()
			.from(goal)
			.where(and(eq(goal.userId, userId), eq(goal.status, 'archived')))
			.orderBy(desc(goal.updatedAt));
	}

	async listCompletedByUser(userId: string): Promise<Goal[]> {
		return db
			.select()
			.from(goal)
			.where(and(eq(goal.userId, userId), eq(goal.status, 'completed')))
			.orderBy(desc(goal.updatedAt));
	}

	async create(input: CreateGoalInput): Promise<Goal> {
		const [row] = await db
			.insert(goal)
			.values({
				userId: input.userId,
				title: input.title,
				description: input.description ?? null,
				category: input.category ?? null,
				motivation: input.motivation ?? null,
				targetDate: input.targetDate ?? null,
				status: 'active'
			})
			.returning();

		return row;
	}

	async update(id: string, userId: string, patch: UpdateGoalInput): Promise<Goal> {
		const [row] = await db
			.update(goal)
			.set({
				...patch,
				updatedAt: new Date()
			})
			.where(and(eq(goal.id, id), eq(goal.userId, userId)))
			.returning();

		if (!row) throw new NotFoundError('Goal tidak ditemukan');
		return row;
	}

	async updateStatus(id: string, userId: string, status: GoalStatus): Promise<Goal> {
		const [row] = await db
			.update(goal)
			.set({ status, updatedAt: new Date() })
			.where(and(eq(goal.id, id), eq(goal.userId, userId)))
			.returning();

		if (!row) throw new NotFoundError('Goal tidak ditemukan');
		return row;
	}

	async delete(id: string, userId: string): Promise<void> {
		await db.delete(goal).where(and(eq(goal.id, id), eq(goal.userId, userId)));
	}
	async findByIdWithDetailsForUser(id: string, userId: string): Promise<GoalDetails | null> {
		const row = await db.query.goal.findFirst({
			where: and(eq(goal.id, id), eq(goal.userId, userId)),
			with: {
				milestones: {
					with: {
						steps: true
					},
					orderBy: (milestone, { desc }) => [desc(milestone.sortOrder)]
				}
			}
		});
		if (!row) return null;
		return row;
	}
}
