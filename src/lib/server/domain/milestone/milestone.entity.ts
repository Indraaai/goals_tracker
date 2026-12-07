import type { Step } from '#lib/server/domain/step/step.entity.ts';

export interface Milestone {
	id: string;
	goalId: string;
	title: string;
	dueDate: string | null;
	sortOrder: number;
	createdAt: Date;
}

export interface MilestoneWithSteps extends Milestone {
	steps: Step[];
}
