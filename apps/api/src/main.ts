import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';
import 'dotenv/config';
import { VERCEL_SWAGGER_FIX_OPTIONS } from './shared/constants';
import { cleanupOpenApiDoc } from 'nestjs-zod';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  const apiPrefix = process.env.API_PREFIX ?? '';
  const swaggerPrefix = process.env.SWAGGER_PREFIX ?? 'swagger';
  const port = process.env.PORT ?? 3000;
  const host = process.env.HOST ?? 'http://localhost';

  app.setGlobalPrefix(apiPrefix);

  const config = new DocumentBuilder()
    .setTitle('Review Sentiment API')
    .setVersion('1.0')
    .build();
  const document = cleanupOpenApiDoc(SwaggerModule.createDocument(app, config));
  SwaggerModule.setup(swaggerPrefix, app, document, VERCEL_SWAGGER_FIX_OPTIONS);

  await app.listen(port ?? 3000);

  logger.log(`Server started at ${host}:${port}/`);
  logger.log(
    `Api available at ${host}:${port}/${apiPrefix ? `${apiPrefix}/` : ''}`,
  );
  logger.log(`Swagger available at ${host}:${port}/${swaggerPrefix}/`);
}
bootstrap();
