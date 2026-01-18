import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  // Konfiguracja CORS (wymagane dla credentials/cookies)
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
    credentials: true,
  });

  // Konfiguracja cookie-parser (wymagane dla JWT w cookies)
  app.use(cookieParser());

  await app.listen(process.env.PORT ?? 9000);
}
bootstrap();
