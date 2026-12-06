export class AuthError extends Error {
	constructor(
		message: string,
		public readonly code: string
	) {
		super(message);
		this.name = 'AuthError';
	}
}

export class InvalidCredentialsError extends AuthError {
	constructor(message = 'Email atau password salah') {
		super(message, 'INVALID_CREDENTIALS');
		this.name = 'InvalidCredentialsError';
	}
}

export class EmailAlreadyExistsError extends AuthError {
	constructor(message = 'Email sudah terdaftar') {
		super(message, 'EMAIL_EXISTS');
		this.name = 'EmailAlreadyExistsError';
	}
}

export class WeakPasswordError extends AuthError {
	constructor(message = 'Password minimal 8 karakter') {
		super(message, 'WEAK_PASSWORD');
		this.name = 'WeakPasswordError';
	}
}

export class ValidationError extends AuthError {
	constructor(message: string) {
		super(message, 'VALIDATION');
		this.name = 'ValidationError';
	}
}
