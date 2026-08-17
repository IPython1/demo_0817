import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { PaymentStatus } from '../../ecommerce-common/enums/payment-status.enum';
import { decimalTransformer } from '../../ecommerce-common/transformers/decimal.transformer';
import { Order } from './order.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  orderId: string;

  @ManyToOne(() => Order, (order) => order.payments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @Column({ length: 32 })
  channel: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, transformer: decimalTransformer })
  amount: number;

  @Column({ type: 'varchar', length: 32 })
  status: PaymentStatus;

  @Column({ length: 80 })
  transactionNo: string;

  @Column({ type: 'datetime' })
  paidAt: Date;

  @CreateDateColumn()
  createdAt: Date;
}
