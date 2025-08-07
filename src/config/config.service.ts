import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

@Injectable()
export class ConfigService {
  constructor(private readonly nestConfigService: NestConfigService) {}

  get getDbHost(): string | undefined {
    return this.nestConfigService.get<string>('POSTGRES_HOST');
  }

  get getDbPort(): number | undefined {
    return this.nestConfigService.get<number>('POSTGRES_PORT');
  }

  get getDbUsername(): string | undefined {
    return this.nestConfigService.get<string>('POSTGRES_USER');
  }

  get getDbPassword(): string | undefined {
    return this.nestConfigService.get<string>('POSTGRES_PASSWORD');
  }

  get getDbName(): string | undefined {
    return this.nestConfigService.get<string>('POSTGRES_DB');
  }

  get getPathPrefix(): string | undefined {
    return this.nestConfigService.get<string>('PATH_PREFIX');
  }

  get getSslConfig() {
    const sslEnabledOnServer = this.nestConfigService.get<string>(
      'POSTGRES_SSL_ENABLED_ON_SERVER',
    );
    if (sslEnabledOnServer === 'true') {
      return {
        ssl: {
          rejectUnauthorized: false,
        },
      };
    } else {
      return {};
    }
  }
}
