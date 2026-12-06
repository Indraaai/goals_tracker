import { describe, it, expect } from 'vitest';
import { z } from 'zod';

describe('smoke test - scaffold', () => {
	it('vitest jalan', () => {
		expect(1 + 1).toBe(2);
	});

	it('zod terpasang dan berfungsi', () => {
		const schema = z.string().min(1).max(10);
		expect(schema.safeParse('goal').success).toBe(true);
		expect(schema.safeParse('').success).toBe(false);
	});
});
