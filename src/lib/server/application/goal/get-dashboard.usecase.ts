import type { GoalRepository } from '#lib/server/domain/goal/goal.repository.ts';
import type { Goal } from '#lib/server/domain/goal/goal.entity.ts';

export class GetDashboardUseCase {
	constructor(private readonly goalRepo: GoalRepository) {}
	async execute(userId: string): Promise<Goal[]> {
		return this.goalRepo.listActiveByUser(userId);
	}
}
