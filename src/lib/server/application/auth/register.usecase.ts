import type { AuthRepository, RegisterInput } from '../../domain/auth/auth.repository';
import type { AuthSession } from '../../domain/auth/auth.entity';
import { ValidationError, WeakPasswordError } from '../../domain/auth/auth.errors';

export class RegisterUseCase {
	constructor(private readonly authRepo: AuthRepository) {}

	async execute(input: RegisterInput): Promise<AuthSession> {
		const email = input.email.trim().toLowerCase();
		const name = input.name.trim();

		if (!name) throw new ValidationError('Nama wajib diisi');
		if (!email.includes('@')) throw new ValidationError('Format email tidak valid');
		if (input.password.length < 8) throw new WeakPasswordError();

		return this.authRepo.register({
			email,
			password: input.password,
			name
		});
	}
}
