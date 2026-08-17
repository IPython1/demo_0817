import { Injectable } from '@nestjs/common';
import { CreateOrderCommand, OrderManager } from '../ecommerce-manager/order.manager';

@Injectable()
export class OrderTransactionService {
  constructor(private readonly orders: OrderManager) {}

  createOrder(command: CreateOrderCommand) {
    return this.orders.createOrder(command);
  }

  getOrder(id: string) {
    return this.orders.getOrder(id);
  }
}
