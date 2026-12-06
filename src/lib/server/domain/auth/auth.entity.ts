export interface AuthUser {
	id: string;
	email: string;
	name: string;
	emailVerified: boolean;
	image: string | null;
}

export interface AuthSession {
	id: string;
	expiresAt: Date;
	user: AuthUser;
}
