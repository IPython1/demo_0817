import { Injectable } from '@nestjs/common';
import { ProductManager } from '../ecommerce-manager/product.manager';

@Injectable()
export class ProductCatalogService {
  constructor(private readonly products: ProductManager) {}

  listProducts() {
    return this.products.listActiveProducts();
  }

  getProduct(id: number) {
    return this.products.getProduct(id);
  }
}
