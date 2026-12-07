import { asc, eq, inArray } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { milestone, step } from '#lib/server/db/goals.schema.ts';
import { NotFoundError } from '#lib/server/domain/goal/goal.errors.ts';
import type {
	CreateMilestoneInput,
	MilestoneRepository,
	UpdateMilestoneInput
} from '#lib/server/domain/milestone/milestone.repository.ts';
import type {
	Milestone,
	MilestoneWithSteps
} from '#lib/server/domain/milestone/milestone.entity.ts';
import type { Step } from '#lib/server/domain/step/step.entity.ts';

export class DrizzleMilestoneRepository implements MilestoneRepository {
	async findById(id: string): Promise<Milestone | null> {
		const [row] = await db.select().from(milestone).where(eq(milestone.id, id)).limit(1);
		return row ?? null;
	}

	async listByGoalWithSteps(goalId: string): Promise<MilestoneWithSteps[]> {
		const milestones = await db
			.select()
			.from(milestone)
			.where(eq(milestone.goalId, goalId))
			.orderBy(asc(milestone.sortOrder), asc(milestone.createdAt));

		if (milestones.length === 0) return [];

		const milestoneIds = milestones.map((m) => m.id);
		const steps = await db
			.select()
			.from(step)
			.where(inArray(step.milestoneId, milestoneIds))
			.orderBy(asc(step.sortOrder), asc(step.createdAt));

		const stepsByMilestone = new Map<string, Step[]>();
		for (const s of steps) {
			const list = stepsByMilestone.get(s.milestoneId) ?? [];
			list.push(s);
			stepsByMilestone.set(s.milestoneId, list);
		}

		return milestones.map((m) => ({
			...m,
			steps: stepsByMilestone.get(m.id) ?? []
		}));
	}

	async create(input: CreateMilestoneInput): Promise<Milestone> {
		const [row] = await db
			.insert(milestone)
			.values({
				goalId: input.goalId,
				title: input.title,
				dueDate: input.dueDate ?? null,
				sortOrder: input.sortOrder ?? 0
			})
			.returning();

		return row;
	}

	async update(id: string, patch: UpdateMilestoneInput): Promise<Milestone> {
		const [row] = await db.update(milestone).set(patch).where(eq(milestone.id, id)).returning();

		if (!row) throw new NotFoundError('Milestone tidak ditemukan');
		return row;
	}

	async delete(id: string): Promise<void> {
		await db.delete(milestone).where(eq(milestone.id, id));
	}
}
