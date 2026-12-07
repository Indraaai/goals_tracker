import { error, fail, redirect } from '@sveltejs/kit';
import { container } from '#lib/server/container.ts';
import { createMilestoneSchema } from '#lib/server/domain/milestone/milestone.validator.ts';
import { createStepSchema } from '#lib/server/domain/step/step.validator.ts';
import type { Actions, PageServerLoad } from './$types';

function readText(form: FormData, key: string): string {
	const value = form.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

function readOptionalText(form: FormData, key: string): string | null {
	const text = readText(form, key);
	return text.length > 0 ? text : null;
}

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		redirect(303, '/login');
	}

	const goal = await container.goalRepo.findByIdForUser(params.id, locals.user.id);
	if (!goal) {
		error(404, 'Target tidak ditemukan');
	}

	const milestones = await container.milestoneRepo.listByGoalWithSteps(goal.id);

	return {
		goal,
		milestones
	};
};

export const actions = {
	createMilestone: async ({ request, params, locals }) => {
		if (!locals.user) redirect(303, '/login');

		const goal = await container.goalRepo.findByIdForUser(params.id, locals.user.id);
		if (!goal) return fail(404, { message: 'Target tidak ditemukan' });

		const form = await request.formData();
		const parsed = createMilestoneSchema.safeParse({
			goalId: goal.id,
			title: readText(form, 'title'),
			dueDate: readOptionalText(form, 'dueDate')
		});

		if (!parsed.success) {
			return fail(400, {
				message: parsed.error.issues[0]?.message ?? 'Data milestone tidak valid'
			});
		}

		await container.milestoneRepo.create(parsed.data);
		return { success: true };
	},

	deleteMilestone: async ({ request, params, locals }) => {
		if (!locals.user) redirect(303, '/login');

		const goal = await container.goalRepo.findByIdForUser(params.id, locals.user.id);
		if (!goal) return fail(404, { message: 'Target tidak ditemukan' });

		const form = await request.formData();
		const milestoneId = readText(form, 'milestoneId');
		if (!milestoneId) return fail(400, { message: 'ID milestone tidak valid' });

		await container.milestoneRepo.delete(milestoneId);
		return { success: true };
	},

	createStep: async ({ request, params, locals }) => {
		if (!locals.user) redirect(303, '/login');

		const goal = await container.goalRepo.findByIdForUser(params.id, locals.user.id);
		if (!goal) return fail(404, { message: 'Target tidak ditemukan' });

		const form = await request.formData();
		const parsed = createStepSchema.safeParse({
			milestoneId: readText(form, 'milestoneId'),
			title: readText(form, 'title')
		});

		if (!parsed.success) {
			return fail(400, {
				message: parsed.error.issues[0]?.message ?? 'Data langkah tidak valid'
			});
		}

		await container.stepRepo.create(parsed.data);
		return { success: true };
	},

	toggleStep: async ({ request, params, locals }) => {
		if (!locals.user) redirect(303, '/login');

		const goal = await container.goalRepo.findByIdForUser(params.id, locals.user.id);
		if (!goal) return fail(404, { message: 'Target tidak ditemukan' });

		const form = await request.formData();
		const stepId = readText(form, 'stepId');
		const isDone = readText(form, 'isDone') === 'true';

		if (!stepId) return fail(400, { message: 'ID langkah tidak valid' });

		await container.stepRepo.toggleDone(stepId, !isDone);
		return { success: true };
	},

	deleteStep: async ({ request, params, locals }) => {
		if (!locals.user) redirect(303, '/login');

		const goal = await container.goalRepo.findByIdForUser(params.id, locals.user.id);
		if (!goal) return fail(404, { message: 'Target tidak ditemukan' });

		const form = await request.formData();
		const stepId = readText(form, 'stepId');
		if (!stepId) return fail(400, { message: 'ID langkah tidak valid' });

		await container.stepRepo.delete(stepId);
		return { success: true };
	}
} satisfies Actions;
