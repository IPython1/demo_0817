import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OrderStatus } from '../../ecommerce-common/enums/order-status.enum';
import { decimalTransformer } from '../../ecommerce-common/transformers/decimal.transformer';
import { OrderItem } from './order-item.entity';
import { Payment } from './payment.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 32, default: OrderStatus.PendingPayment })
  status: OrderStatus;

  @Column({ type: 'decimal', precision: 12, scale: 2, transformer: decimalTransformer })
  totalAmount: number;

  @Column({ length: 80 })
  buyerName: string;

  @Column({ length: 40 })
  buyerPhone: string;

  @Column({ length: 300 })
  buyerAddress: string;

  @Column({ type: 'datetime', nullable: true })
  paidAt: Date | null;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items: OrderItem[];

  @OneToMany(() => Payment, (payment) => payment.order)
  payments: Payment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
