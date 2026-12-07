import type { Step } from './step.entity.ts';

export interface CreateStepInput {
	milestoneId: string;
	title: string;
	sortOrder?: number;
}

export interface UpdateStepInput {
	title?: string;
	isDone?: boolean;
	sortOrder?: number;
}

export interface StepRepository {
	findById(id: string): Promise<Step | null>;
	listByMilestone(milestoneId: string): Promise<Step[]>;
	create(input: CreateStepInput): Promise<Step>;
	update(id: string, patch: UpdateStepInput): Promise<Step>;
	toggleDone(id: string, isDone: boolean): Promise<Step>;
	delete(id: string): Promise<void>;
}
