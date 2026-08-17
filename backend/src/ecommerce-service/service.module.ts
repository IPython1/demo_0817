import { Module } from '@nestjs/common';
import { EcommerceManagerModule } from '../ecommerce-manager/manager.module';
import { OrderTransactionService } from './order-transaction.service';
import { PaymentProcessingService } from './payment-processing.service';
import { ProductCatalogService } from './product-catalog.service';

@Module({
  imports: [EcommerceManagerModule],
  providers: [ProductCatalogService, OrderTransactionService, PaymentProcessingService],
  exports: [ProductCatalogService, OrderTransactionService, PaymentProcessingService],
})
export class EcommerceServiceModule {}
