import type { GoalRepository, CreateGoalInput } from '#lib/server/domain/goal/goal.repository.ts';
import type { Goal } from '#lib/server/domain/goal/goal.entity.ts';
import { createGoalSchema } from '#lib/server/domain/goal/goal.validator.ts';
import { ValidationError } from '#lib/server/domain/goal/goal.errors.ts'; // Kita pakai error yg sudah ada

export class CreateGoalUseCase {
	constructor(private readonly goalRepo: GoalRepository) {}

	async execute(input: CreateGoalInput): Promise<Goal> {
		// Validasi pakai Zod
		const result = createGoalSchema.safeParse(input);
		if (!result.success) {
			// Ambil pesan error pertama
			const firstError = result.error.issues[0]?.message ?? 'Data tidak valid';
			throw new ValidationError(firstError);
		}

		return this.goalRepo.create({
			...input,
			title: result.data.title
		});
	}
}
