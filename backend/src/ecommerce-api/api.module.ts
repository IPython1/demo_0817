import { Module } from '@nestjs/common';
import { EcommerceServiceModule } from '../ecommerce-service/service.module';
import { OrderController } from './order.controller';
import { PaymentController } from './payment.controller';
import { ProductController } from './product.controller';

@Module({
  imports: [EcommerceServiceModule],
  controllers: [ProductController, OrderController, PaymentController],
})
export class EcommerceApiModule {}
