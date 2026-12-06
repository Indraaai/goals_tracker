export type GoalStatus = 'active' | 'completed' | 'archived' | 'cancelled';

export interface Goal {
	id: string;
	userId: string;
	title: string;
	description: string | null;
	category: string | null;
	motivation: string | null;
	targetDate: string | null;
	status: GoalStatus;
	createdAt: Date;
	updatedAt: Date;
}
