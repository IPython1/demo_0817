import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductRepository } from '../ecommerce-dal/repositories/product.repository';
import { ProductCacheService } from '../ecommerce-sal/product-cache.service';

@Injectable()
export class ProductManager {
  constructor(
    private readonly products: ProductRepository,
    private readonly cache: ProductCacheService,
  ) {}

  async listActiveProducts() {
    const cached = await this.cache.getProductList();
    if (cached) return cached;

    const products = await this.products.findActive();
    await this.cache.setProductList(products);
    return products;
  }

  async getProduct(id: number) {
    const cached = await this.cache.getProduct(id);
    if (cached) return cached;

    const product = await this.products.findActiveById(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    await this.cache.setProduct(product);
    return product;
  }
}
