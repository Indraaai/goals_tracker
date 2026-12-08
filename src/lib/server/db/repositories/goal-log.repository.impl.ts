import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { goalLog } from '#lib/server/db/goals.schema.ts';
import type {
	CreateGoalLogInput,
	GoalLogRepository
} from '#lib/server/domain/log/goal-log.repository.ts';
import type { GoalLog } from '#lib/server/domain/log/goal-log.entity.ts';

export class DrizzleGoalLogRepository implements GoalLogRepository {
	async listByGoal(goalId: string): Promise<GoalLog[]> {
		return db
			.select()
			.from(goalLog)
			.where(eq(goalLog.goalId, goalId))
			.orderBy(desc(goalLog.createdAt));
	}

	async create(input: CreateGoalLogInput): Promise<GoalLog> {
		const [row] = await db
			.insert(goalLog)
			.values({
				goalId: input.goalId,
				note: input.note,
				obstacle: input.obstacle ?? null,
				nextStep: input.nextStep ?? null
			})
			.returning();

		return row;
	}

	async delete(id: string): Promise<void> {
		await db.delete(goalLog).where(eq(goalLog.id, id));
	}
}
