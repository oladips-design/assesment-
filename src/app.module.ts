import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { SubmissionModule } from './submission/submission.module';

@Module({
  imports: [ConfigModule, DatabaseModule, SubmissionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
