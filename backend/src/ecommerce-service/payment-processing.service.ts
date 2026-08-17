import { Injectable } from '@nestjs/common';
import { PaymentManager } from '../ecommerce-manager/payment.manager';

@Injectable()
export class PaymentProcessingService {
  constructor(private readonly payments: PaymentManager) {}

  payOrder(orderId: string, channel: string) {
    return this.payments.payOrder(orderId, channel);
  }
}
