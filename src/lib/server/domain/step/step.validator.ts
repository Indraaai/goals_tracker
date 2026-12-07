import { z } from 'zod';

export const createStepSchema = z.object({
	milestoneId: z.string().uuid('ID milestone tidak valid'),
	title: z.string().trim().min(1, 'Judul langkah wajib diisi').max(200, 'Judul terlalu panjang'),
	sortOrder: z.number().int().min(0).optional()
});

export const updateStepSchema = z.object({
	title: z
		.string()
		.trim()
		.min(1, 'Judul langkah wajib diisi')
		.max(200, 'Judul terlalu panjang')
		.optional(),
	isDone: z.boolean().optional(),
	sortOrder: z.number().int().min(0).optional()
});
