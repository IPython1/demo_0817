import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { Product } from '../ecommerce-dal/entities/product.entity';
import { REDIS_CLIENT } from './redis.constants';

@Injectable()
export class ProductCacheService {
  private readonly logger = new Logger(ProductCacheService.name);

  constructor(
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    private readonly config: ConfigService,
  ) {}

  async getProductList(): Promise<Product[] | null> {
    return this.getJson<Product[]>('catalog:products');
  }

  async setProductList(products: Product[]): Promise<void> {
    await this.setJson('catalog:products', products);
  }

  async getProduct(id: number): Promise<Product | null> {
    return this.getJson<Product>(`catalog:product:${id}`);
  }

  async setProduct(product: Product): Promise<void> {
    await this.setJson(`catalog:product:${product.id}`, product);
  }

  async invalidateProducts(productIds: number[]): Promise<void> {
    try {
      const keys = ['catalog:products', ...productIds.map((id) => `catalog:product:${id}`)];
      await this.redis.del(...keys);
    } catch (error) {
      this.logger.warn(`Redis invalidation failed: ${(error as Error).message}`);
    }
  }

  private async getJson<T>(key: string): Promise<T | null> {
    try {
      const value = await this.redis.get(key);
      return value ? (JSON.parse(value) as T) : null;
    } catch (error) {
      this.logger.warn(`Redis read failed for ${key}: ${(error as Error).message}`);
      return null;
    }
  }

  private async setJson(key: string, value: unknown): Promise<void> {
    try {
      const ttl = this.config.get<number>('redis.productCacheTtlSeconds') || 300;
      await this.redis.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      this.logger.warn(`Redis write failed for ${key}: ${(error as Error).message}`);
    }
  }
}
