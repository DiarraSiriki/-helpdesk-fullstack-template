import { RequestMethod } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { AppConfigService } from './env.js';

async function bootstrap() {
	const app = await NestFactory.create(AppModule, {
		instrument: ObserveInstrument,
	});
	const config = app.get(ConfigService) as AppConfigService;
	app.use(helmet());
	app.enableCors({
		origin: config.get('CORS_ORIGINS', { infer: true }),
		credentials: true,
	});
	app.setGlobalPrefix(config.get('API_PREFIX', { infer: true }), {
		exclude: [{ path: 'health', method: RequestMethod.GET }],
	});
	if (config.get('NODE_ENV', { infer: true }) !== 'production') {
		const document = SwaggerModule.createDocument(
			app,
			new DocumentBuilder()
				.setTitle('Helpdesk API')
				.setDescription('API du template helpdesk')
				.setVersion('1.0')
				.build(),
		);
		SwaggerModule.setup('docs', app, document);
	}
	app.enableShutdownHooks();
	await app.listen(config.get('PORT', { infer: true }));
}
await bootstrap();
