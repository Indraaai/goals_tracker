import { z } from 'zod';

export const createMilestoneSchema = z.object({
	goalId: z.string().uuid('ID goal tidak valid'),
	title: z.string().trim().min(1, 'Judul milestone wajib diisi').max(200, 'Judul terlalu panjang'),
	dueDate: z.string().nullable().optional(),
	sortOrder: z.number().int().min(0).optional()
});

export const updateMilestoneSchema = createMilestoneSchema.omit({ goalId: true }).partial();
