import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validação global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Prefixo global para rotas, exceto /db-check
  app.setGlobalPrefix('api', {
    exclude: [{ path: 'db-check', method: undefined }],
  });

  await app.listen(3000);
  console.log('Listening on http://localhost:3000');
}
bootstrap();
