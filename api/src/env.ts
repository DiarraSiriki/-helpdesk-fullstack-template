import type { ConfigService } from '@nestjs/config';
import { z } from 'zod';

const csv = z
	.string()
	.transform((value) =>
		value
			.split(',')
			.map((entry) => entry.trim())
			.filter(Boolean),
	)
	.pipe(z.array(z.string()).min(1));

export const envSchema = z.object({
	NODE_ENV: z
		.enum(['development', 'test', 'production'])
		.default('development'),
	PORT: z.coerce.number().int().positive().default(4000),
	DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }).optional(),
	API_PREFIX: z.string().default('api/v1'),
	CORS_ORIGINS: csv.default(['http://localhost:5173']),
});

export type Env = z.infer<typeof envSchema>;
export type AppConfigService = ConfigService<Env, true>;

export function validateEnv(raw: Record<string, unknown>): Env {
	const parsed = envSchema.safeParse(raw);
	if (!parsed.success) {
		throw new Error(
			`Invalid environment variables:\n${z.prettifyError(parsed.error)}`,
		);
	}
	return parsed.data;
}
