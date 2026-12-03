import { z } from 'zod';

const envSchema = z.object({
	VITE_API_URL: z.url().default('http://localhost:4000/api/v1'),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
	const details = parsed.error.issues
		.map((issue) => `- ${issue.path.join('.')}: ${issue.message}`)
		.join('\n');

	throw new Error(`Variables d'environnement invalides :\n${details}`);
}

export const env = parsed.data;
