import { Module } from '@nestjs/common';
import { PaymentEventsListener } from './payment-events.listener';

@Module({
  providers: [PaymentEventsListener],
})
export class EcommerceEventsModule {}
