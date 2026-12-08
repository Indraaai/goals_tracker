import { z } from 'zod';

export const createGoalLogSchema = z.object({
	goalId: z.string().uuid('ID goal tidak valid'),
	note: z
		.string()
		.trim()
		.min(1, 'Catatan progres wajib diisi')
		.max(2000, 'Catatan terlalu panjang'),
	obstacle: z.string().trim().max(1000).nullable().optional(),
	nextStep: z.string().trim().max(1000).nullable().optional()
});
