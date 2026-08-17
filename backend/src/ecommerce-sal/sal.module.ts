import { Inject, Module, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { MockPaymentGatewayService } from './mock-payment-gateway.service';
import { ProductCacheService } from './product-cache.service';
import { REDIS_CLIENT } from './redis.constants';

@Module({
  providers: [
    {
      provide: REDIS_CLIENT,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const client = new Redis({
          host: config.get<string>('redis.host'),
          port: config.get<number>('redis.port'),
          password: config.get<string>('redis.password'),
          maxRetriesPerRequest: 1,
          enableOfflineQueue: false,
        });
        client.on('error', () => undefined);
        return client;
      },
    },
    ProductCacheService,
    MockPaymentGatewayService,
  ],
  exports: [ProductCacheService, MockPaymentGatewayService],
})
export class EcommerceSalModule implements OnModuleDestroy {
  constructor(@Inject(REDIS_CLIENT) private readonly redis: Redis) {}

  async onModuleDestroy() {
    await this.redis.quit();
  }
}
