import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3002;
  
  app.enableCors();
  await app.listen(port);
  console.log(`Notification Service running on port ${port}`);
}
bootstrap();