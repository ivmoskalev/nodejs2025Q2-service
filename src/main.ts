import 'reflect-metadata';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, OpenAPIObject } from '@nestjs/swagger';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { load } from 'js-yaml';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const apiSpecPath = join(__dirname, '..', 'doc', 'api.yaml');

  try {
    const apiSpecText = await readFile(apiSpecPath, 'utf8');
    const document = load(apiSpecText) as OpenAPIObject;

    SwaggerModule.setup('doc', app, document);
  } catch (error) {
    console.error('Failed to load OpenAPI spec:', error.message);
  }

  const port = process.env.PORT || 4000;
  await app.listen(port);
}
bootstrap();
