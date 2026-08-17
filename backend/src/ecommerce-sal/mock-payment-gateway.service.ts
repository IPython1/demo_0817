import { Injectable } from '@nestjs/common';

export interface MockPaymentResult {
  transactionNo: string;
  paidAt: Date;
}

@Injectable()
export class MockPaymentGatewayService {
  async pay(orderId: string, amount: number, channel: string): Promise<MockPaymentResult> {
    const suffix = Math.random().toString(36).slice(2, 10).toUpperCase();
    const cents = Math.round(amount * 100);
    return {
      transactionNo: `${channel}-${orderId.slice(0, 8)}-${cents}-${suffix}`,
      paidAt: new Date(),
    };
  }
}
