import { BetterAuthRepository } from '#lib/server/db/repositories/auth.repository.impl.ts';
import { RegisterUseCase } from '#lib/server/application/auth/register.usecase.ts';
import { LoginUseCase } from '#lib/server/application/auth/login.usecase.ts';
import { LogoutUseCase } from '#lib/server/application/auth/logout.usecase.ts';
import { DrizzleGoalRepository } from '#lib/server/db/repositories/goal.repository.impl.ts';
import { GetDashboardUseCase } from '#lib/server/application/goal/get-dashboard.usecase.ts';
import { CreateGoalUseCase } from '#lib/server/application/goal/create-goal.usecase.ts';

const authRepo = new BetterAuthRepository();
const goalRepo = new DrizzleGoalRepository();

export const container = {
	authRepo,
	registerUseCase: new RegisterUseCase(authRepo),
	loginUseCase: new LoginUseCase(authRepo),
	logoutUseCase: new LogoutUseCase(authRepo),

	goalRepo,
	createGoalUseCase: new CreateGoalUseCase(goalRepo),
	getDashboardUseCase: new GetDashboardUseCase(goalRepo)
};
