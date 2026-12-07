export interface Step {
	id: string;
	milestoneId: string;
	title: string;
	isDone: boolean;
	completedAt: Date | null;
	sortOrder: number;
	createdAt: Date;
}
