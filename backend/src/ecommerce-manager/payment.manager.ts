import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { DataSource } from 'typeorm';
import { OrderStatus } from '../ecommerce-common/enums/order-status.enum';
import { PaymentStatus } from '../ecommerce-common/enums/payment-status.enum';
import { Order } from '../ecommerce-dal/entities/order.entity';
import { Payment } from '../ecommerce-dal/entities/payment.entity';
import { MockPaymentGatewayService } from '../ecommerce-sal/mock-payment-gateway.service';
import { PaymentCompletedEvent } from '../ecommerce-events/payment-completed.event';

@Injectable()
export class PaymentManager {
  constructor(
    private readonly dataSource: DataSource,
    private readonly gateway: MockPaymentGatewayService,
    private readonly events: EventEmitter2,
  ) {}

  async payOrder(orderId: string, channel: string) {
    const payment = await this.dataSource.transaction(async (manager) => {
      const orderRepository = manager.getRepository(Order);
      const paymentRepository = manager.getRepository(Payment);
      const order = await orderRepository.findOne({ where: { id: orderId } });

      if (!order) {
        throw new NotFoundException('Order not found');
      }
      if (order.status === OrderStatus.Paid) {
        throw new ConflictException('Order has already been paid');
      }
      if (order.status !== OrderStatus.PendingPayment) {
        throw new ConflictException('Order is not payable');
      }

      const result = await this.gateway.pay(order.id, order.totalAmount, channel);
      const savedPayment = await paymentRepository.save(
        paymentRepository.create({
          order,
          orderId: order.id,
          channel,
          amount: order.totalAmount,
          status: PaymentStatus.Success,
          transactionNo: result.transactionNo,
          paidAt: result.paidAt,
        }),
      );

      order.status = OrderStatus.Paid;
      order.paidAt = result.paidAt;
      await orderRepository.save(order);

      return savedPayment;
    });

    this.events.emit(
      'payment.completed',
      new PaymentCompletedEvent(payment.orderId, payment.id, payment.amount, payment.channel),
    );

    return payment;
  }
}
