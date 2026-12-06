import { BetterAuthRepository } from '#lib/server/db/repositories/auth.repository.impl.ts';
import { RegisterUseCase } from '#lib/server/application/auth/register.usecase.ts';
import { LoginUseCase } from '#lib/server/application/auth/login.usecase.ts';
import { LogoutUseCase } from '#lib/server/application/auth/logout.usecase.ts';

const authRepo = new BetterAuthRepository();

export const container = {
	authRepo,
	registerUseCase: new RegisterUseCase(authRepo),
	loginUseCase: new LoginUseCase(authRepo),
	logoutUseCase: new LogoutUseCase(authRepo)
};
