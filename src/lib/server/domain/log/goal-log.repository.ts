import type { GoalLog } from './goal-log.entity.ts';

export interface CreateGoalLogInput {
	goalId: string;
	note: string;
	obstacle?: string | null;
	nextStep?: string | null;
}

export interface GoalLogRepository {
	listByGoal(goalId: string): Promise<GoalLog[]>;
	create(input: CreateGoalLogInput): Promise<GoalLog>;
	delete(id: string): Promise<void>;
}
