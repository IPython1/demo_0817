import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OrderTransactionService } from '../ecommerce-service/order-transaction.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrderController {
  constructor(private readonly orders: OrderTransactionService) {}

  @Post()
  createOrder(@Body() body: CreateOrderDto) {
    return this.orders.createOrder(body);
  }

  @Get(':id')
  getOrder(@Param('id') id: string) {
    return this.orders.getOrder(id);
  }
}
