export class DomainError extends Error {
	constructor(
		message: string,
		public readonly code: string
	) {
		super(message);
		this.name = 'DomainError';
	}
}

export class ValidationError extends DomainError {
	constructor(
		message: string,
		public readonly fields?: Record<string, string>
	) {
		super(message, 'VALIDATION');
		this.name = 'ValidationError';
	}
}

export class NotFoundError extends DomainError {
	constructor(message = 'Data tidak ditemukan') {
		super(message, 'NOT_FOUND');
		this.name = 'NotFoundError';
	}
}

export class ForbiddenError extends DomainError {
	constructor(message = 'Tidak berhak mengakses data ini') {
		super(message, 'FORBIDDEN');
		this.name = 'ForbiddenError';
	}
}
