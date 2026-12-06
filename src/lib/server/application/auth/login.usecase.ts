import type { AuthRepository, LoginInput } from '../../domain/auth/auth.repository';
import type { AuthSession } from '../../domain/auth/auth.entity';
import { ValidationError } from '../../domain/auth/auth.errors';

export class LoginUseCase {
	constructor(private readonly authRepo: AuthRepository) {}

	async execute(input: LoginInput): Promise<AuthSession> {
		const email = input.email.trim().toLowerCase();
		if (!email || !input.password) throw new ValidationError('Email dan password wajib diisi');
		return this.authRepo.login({ email, password: input.password });
	}
}
