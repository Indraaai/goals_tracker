export interface Reminder {
	id: string;
	userId: string;
	goalId: string | null;
	channel: string;
	schedule: string;
	isActive: boolean;
	createdAt: Date;
}
