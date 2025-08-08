import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Import configurations or constants
import { ConfigModule } from '../config/config.module';
import { ConfigService } from '../config/config.service';
import { SubmitData } from 'src/submission/entities/submission.entity';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.getDbHost,
        port: configService.getDbPort,
        username: configService.getDbUsername,
        password: configService.getDbPassword,
        database: configService.getDbName,
        entities: [SubmitData],
        synchronize: true,
        extra: {
          ...configService.getSslConfig,
        },
      }),
    }),
  ],
})
export class DatabaseModule {}
