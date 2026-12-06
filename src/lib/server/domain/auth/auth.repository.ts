import type { AuthSession } from './auth.entity';

export interface RegisterInput {
	email: string;
	password: string;
	name: string;
}

export interface LoginInput {
	email: string;
	password: string;
}

export interface AuthRepository {
	register(input: RegisterInput): Promise<AuthSession>;
	login(input: LoginInput): Promise<AuthSession>;
	getSession(headers: Headers): Promise<AuthSession | null>;
	logout(headers: Headers): Promise<void>;
}
