import { NestApplication, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import * as bodyParser from 'body-parser';
// import { ConfigService } from './config/config.service';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  let app: NestApplication;

  try {
    app = await NestFactory.create(AppModule);
    app.use(bodyParser.json({ limit: '50mb' }));
    app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

    app.enableCors();
    app.useGlobalPipes(new ValidationPipe());

    const apiPath = `v1/api`;
    app.setGlobalPrefix(apiPath);

    await app.listen(process.env.PORT ?? 3000);
  } catch (error: unknown) {
    if (error instanceof Error) {
      logger.error(`Error during app setup`, error.stack);
    } else {
      logger.error(`Error during application setup`);
    }
  }
}
bootstrap();
