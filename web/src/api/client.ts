import { env } from '../lib/env';
import type { ApiErrorBody } from './types';

export class ApiRequestError extends Error {
	readonly status: number;
	readonly body: ApiErrorBody;

	constructor(status: number, body: ApiErrorBody) {
		super(Array.isArray(body.message) ? body.message.join(', ') : body.message);
		this.name = 'ApiRequestError';
		this.status = status;
		this.body = body;
	}
}

type ApiOptions = Omit<RequestInit, 'body'> & { body?: unknown };

export async function api<T>(
	path: string,
	options: ApiOptions = {},
): Promise<T> {
	const { body, headers, ...rest } = options;
	const response = await fetch(`${env.VITE_API_URL}${path}`, {
		...rest,
		credentials: 'include',
		headers: {
			Accept: 'application/json',
			...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
			...headers,
		},
		body: body === undefined ? undefined : JSON.stringify(body),
	});

	const text = await response.text();
	const payload: unknown = text ? JSON.parse(text) : null;

	if (!response.ok) {
		const body = isApiErrorBody(payload)
			? payload
			: {
					statusCode: response.status,
					error: response.statusText || 'Error',
					message: 'Une erreur est survenue.',
					path,
				};
		throw new ApiRequestError(response.status, body);
	}

	return payload as T;
}

function isApiErrorBody(value: unknown): value is ApiErrorBody {
	return (
		typeof value === 'object' &&
		value !== null &&
		'statusCode' in value &&
		'message' in value
	);
}
