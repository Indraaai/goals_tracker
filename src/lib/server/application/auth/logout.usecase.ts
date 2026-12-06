import type { AuthRepository } from '#lib/server/domain/auth/auth.repository.ts';

export class LogoutUseCase {
	constructor(private readonly authRepo: AuthRepository) {}

	async execute(headers: Headers): Promise<void> {
		await this.authRepo.logout(headers);
	}
}
