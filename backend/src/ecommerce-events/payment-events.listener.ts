import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { PaymentCompletedEvent } from './payment-completed.event';

@Injectable()
export class PaymentEventsListener {
  private readonly logger = new Logger(PaymentEventsListener.name);

  @OnEvent('payment.completed')
  handlePaymentCompleted(event: PaymentCompletedEvent) {
    this.logger.log(
      `Payment completed: order=${event.orderId}, payment=${event.paymentId}, amount=${event.amount}, channel=${event.channel}`,
    );
  }
}
