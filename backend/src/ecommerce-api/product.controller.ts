import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ProductCatalogService } from '../ecommerce-service/product-catalog.service';

@Controller('products')
export class ProductController {
  constructor(private readonly products: ProductCatalogService) {}

  @Get()
  listProducts() {
    return this.products.listProducts();
  }

  @Get(':id')
  getProduct(@Param('id', ParseIntPipe) id: number) {
    return this.products.getProduct(id);
  }
}
