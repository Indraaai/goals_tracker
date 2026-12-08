export interface GoalLog {
	id: string;
	goalId: string;
	note: string;
	obstacle: string | null;
	nextStep: string | null;
	createdAt: Date;
}
