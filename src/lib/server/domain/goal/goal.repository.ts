import type { Goal, GoalStatus, GoalDetails } from './goal.entity';

export interface CreateGoalInput {
	userId: string;
	title: string;
	description?: string | null;
	category?: string | null;
	motivation?: string | null;
	targetDate?: string | null;
}

export interface UpdateGoalInput {
	title?: string;
	description?: string | null;
	category?: string | null;
	motivation?: string | null;
	targetDate?: string | null;
	status?: GoalStatus;
}

export interface GoalRepository {
	findByIdForUser(id: string, userId: string): Promise<Goal | null>;
	listActiveByUser(userId: string): Promise<Goal[]>;
	listArchivedByUser(userId: string): Promise<Goal[]>;
	create(input: CreateGoalInput): Promise<Goal>;
	update(id: string, userId: string, patch: UpdateGoalInput): Promise<Goal>;
	updateStatus(id: string, userId: string, status: GoalStatus): Promise<Goal>;
	delete(id: string, userId: string): Promise<void>;
	findByIdWithDetailsForUser(id: string, userId: string): Promise<GoalDetails | null>;
}
