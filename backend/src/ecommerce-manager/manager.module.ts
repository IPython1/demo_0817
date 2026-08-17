import { Module } from '@nestjs/common';
import { EcommerceDalModule } from '../ecommerce-dal/dal.module';
import { EcommerceSalModule } from '../ecommerce-sal/sal.module';
import { OrderManager } from './order.manager';
import { PaymentManager } from './payment.manager';
import { ProductManager } from './product.manager';

@Module({
  imports: [EcommerceDalModule, EcommerceSalModule],
  providers: [ProductManager, OrderManager, PaymentManager],
  exports: [ProductManager, OrderManager, PaymentManager],
})
export class EcommerceManagerModule {}
