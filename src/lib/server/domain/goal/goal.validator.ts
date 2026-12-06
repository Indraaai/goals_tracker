import { z } from 'zod';

export const createGoalSchema = z.object({
	title: z.string().min(1, 'Judul wajib diisi').max(120, 'Judul maksimal 120 karakter'),
	description: z.string().optional(),
	category: z.string().optional(),
	motivation: z.string().optional(),
	targetDate: z.string().optional() // Format YYYY-MM-DD
});
