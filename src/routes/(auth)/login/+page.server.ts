import { fail, redirect } from '@sveltejs/kit';
import { container } from '#lib/server/container.ts';
import { AuthError } from '#lib/server/domain/auth/auth.errors.ts';
import type { Actions } from './$types';

export const actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const rawEmail = form.get('email');
		const rawPassword = form.get('password');
		const email = typeof rawEmail === 'string' ? rawEmail : '';
		const password = typeof rawPassword === 'string' ? rawPassword : '';
		try {
			await container.loginUseCase.execute({
				email,
				password
			});
		} catch (e) {
			if (e instanceof AuthError) {
				return fail(400, { message: e.message });
			}
			throw e;
		}
		redirect(303, '/dashboard');
	}
} satisfies Actions;
