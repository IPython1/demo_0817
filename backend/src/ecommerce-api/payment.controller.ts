import { Body, Controller, Post } from '@nestjs/common';
import { PaymentProcessingService } from '../ecommerce-service/payment-processing.service';
import { PayOrderDto } from './dto/pay-order.dto';

@Controller('payments')
export class PaymentController {
  constructor(private readonly payments: PaymentProcessingService) {}

  @Post()
  pay(@Body() body: PayOrderDto) {
    return this.payments.payOrder(body.orderId, body.channel || 'MOCK_CARD');
  }
}
