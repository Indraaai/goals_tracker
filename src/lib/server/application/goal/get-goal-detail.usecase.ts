export class GetGoalDetailUseCase<GoalDetails> {
	constructor(
		private readonly goalRepo: {
			findByIdWithDetailsForUser: (goalId: string, userId: string) => Promise<GoalDetails | null>;
		}
	) {}

	async execute(goalId: string, userId: string): Promise<GoalDetails | null> {
		const goal = await this.goalRepo.findByIdWithDetailsForUser(goalId, userId);
		if (!goal) {
			return null;
		}
		return goal;
	}
}
