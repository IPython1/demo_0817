import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderItem } from './entities/order-item.entity';
import { Order } from './entities/order.entity';
import { Payment } from './entities/payment.entity';
import { Product } from './entities/product.entity';
import { OrderRepository } from './repositories/order.repository';
import { PaymentRepository } from './repositories/payment.repository';
import { ProductRepository } from './repositories/product.repository';
import { ProductSeedService } from './seed/product-seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Order, OrderItem, Payment])],
  providers: [ProductRepository, OrderRepository, PaymentRepository, ProductSeedService],
  exports: [TypeOrmModule, ProductRepository, OrderRepository, PaymentRepository],
})
export class EcommerceDalModule {}
