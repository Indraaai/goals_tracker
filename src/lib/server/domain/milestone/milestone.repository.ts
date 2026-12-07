import type { Milestone, MilestoneWithSteps } from './milestone.entity.ts';

export interface CreateMilestoneInput {
	goalId: string;
	title: string;
	dueDate?: string | null;
	sortOrder?: number;
}

export interface UpdateMilestoneInput {
	title?: string;
	dueDate?: string | null;
	sortOrder?: number;
}

export interface MilestoneRepository {
	findById(id: string): Promise<Milestone | null>;
	listByGoalWithSteps(goalId: string): Promise<MilestoneWithSteps[]>;
	create(input: CreateMilestoneInput): Promise<Milestone>;
	update(id: string, patch: UpdateMilestoneInput): Promise<Milestone>;
	delete(id: string): Promise<void>;
}
