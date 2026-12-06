import { APIError } from 'better-auth/api';
import { auth } from '#lib/server/auth.ts';
import type {
	AuthRepository,
	RegisterInput,
	LoginInput
} from '#lib/server/domain/auth/auth.repository.ts';
import type { AuthSession } from '#lib/server/domain/auth/auth.entity.ts';
import {
	EmailAlreadyExistsError,
	InvalidCredentialsError,
	WeakPasswordError,
	AuthError
} from '#lib/server/domain/auth/auth.errors.ts';

type RawSessionResult = {
	user: { id: string; email: string; name: string; emailVerified: boolean; image?: string | null };
	session?: { id: string; expiresAt: Date };
	token?: string | null;
};

export class BetterAuthRepository implements AuthRepository {
	async register(input: RegisterInput): Promise<AuthSession> {
		try {
			await auth.api.signUpEmail({
				body: {
					email: input.email,
					password: input.password,
					name: input.name
				}
			});

			const result = (await auth.api.signInEmail({
				body: {
					email: input.email,
					password: input.password,
					rememberMe: true
				}
			})) as unknown as RawSessionResult;
			return this.mapSession(result);
		} catch (e) {
			throw this.mapError(e);
		}
	}

	async login(input: LoginInput): Promise<AuthSession> {
		try {
			const result = (await auth.api.signInEmail({
				body: {
					email: input.email,
					password: input.password,
					rememberMe: true
				}
			})) as unknown as RawSessionResult;
			return this.mapSession(result);
		} catch (e) {
			throw this.mapError(e);
		}
	}

	async getSession(headers: Headers): Promise<AuthSession | null> {
		const result = await auth.api.getSession({ headers });
		if (!result) return null;
		return this.mapSession(result);
	}

	async logout(headers: Headers): Promise<void> {
		await auth.api.signOut({ headers });
	}

	private mapSession(raw: RawSessionResult): AuthSession {
		return {
			id: raw.session?.id ?? raw.token ?? '',
			expiresAt: raw.session?.expiresAt ?? new Date(),
			user: {
				id: raw.user.id,
				email: raw.user.email,
				name: raw.user.name,
				emailVerified: raw.user.emailVerified,
				image: raw.user.image ?? null
			}
		};
	}

	private mapError(e: unknown): Error {
		if (e instanceof APIError) {
			const code = e.body && 'code' in e.body ? e.body.code : undefined;
			if (code === 'USER_ALREADY_EXISTS' || code === 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL') {
				return new EmailAlreadyExistsError();
			}
			if (code === 'INVALID_EMAIL_OR_PASSWORD' || code === 'INVALID_CREDENTIALS') {
				return new InvalidCredentialsError();
			}
			if (code === 'PASSWORD_TOO_SHORT') {
				return new WeakPasswordError();
			}
			return new AuthError(e.message || 'Auth error', code ?? 'AUTH_ERROR');
		}
		return e instanceof Error ? e : new Error(String(e));
	}
}
