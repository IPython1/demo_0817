import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventEmitterModule } from '@nestjs/event-emitter';
import configuration from './ecommerce-common/config/configuration';
import { validateEnv } from './ecommerce-common/config/env.validation';
import { EcommerceApiModule } from './ecommerce-api/api.module';
import { EcommerceDalModule } from './ecommerce-dal/dal.module';
import { EcommerceEventsModule } from './ecommerce-events/events.module';
import { EcommerceManagerModule } from './ecommerce-manager/manager.module';
import { EcommerceSalModule } from './ecommerce-sal/sal.module';
import { EcommerceServiceModule } from './ecommerce-service/service.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: validateEnv,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('database.host'),
        port: config.get<number>('database.port'),
        username: config.get<string>('database.username'),
        password: config.get<string>('database.password'),
        database: config.get<string>('database.name'),
        synchronize: config.get<boolean>('database.synchronize'),
        autoLoadEntities: true,
      }),
    }),
    EventEmitterModule.forRoot(),
    EcommerceDalModule,
    EcommerceSalModule,
    EcommerceEventsModule,
    EcommerceManagerModule,
    EcommerceServiceModule,
    EcommerceApiModule,
  ],
})
export class AppModule {}
