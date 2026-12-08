import { and, desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { reminder } from '#lib/server/db/goals.schema.ts';
import { NotFoundError } from '#lib/server/domain/goal/goal.errors.ts';
import type {
	CreateReminderInput,
	ReminderRepository
} from '#lib/server/domain/reminder/reminder.repository.ts';
import type { Reminder } from '#lib/server/domain/reminder/reminder.entity.ts';

export class DrizzleReminderRepository implements ReminderRepository {
	async listByGoal(goalId: string, userId: string): Promise<Reminder[]> {
		return db
			.select()
			.from(reminder)
			.where(and(eq(reminder.goalId, goalId), eq(reminder.userId, userId)))
			.orderBy(desc(reminder.createdAt));
	}

	async create(input: CreateReminderInput): Promise<Reminder> {
		const [row] = await db
			.insert(reminder)
			.values({
				userId: input.userId,
				goalId: input.goalId,
				channel: input.channel ?? 'email',
				schedule: input.schedule,
				isActive: true
			})
			.returning();

		return row;
	}

	async toggleActive(id: string, userId: string, isActive: boolean): Promise<Reminder> {
		const [row] = await db
			.update(reminder)
			.set({ isActive })
			.where(and(eq(reminder.id, id), eq(reminder.userId, userId)))
			.returning();

		if (!row) throw new NotFoundError('Pengingat tidak ditemukan');
		return row;
	}

	async delete(id: string, userId: string): Promise<void> {
		await db.delete(reminder).where(and(eq(reminder.id, id), eq(reminder.userId, userId)));
	}
}
