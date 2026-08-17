import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../entities/order.entity';

@Injectable()
export class OrderRepository {
  constructor(
    @InjectRepository(Order)
    private readonly repository: Repository<Order>,
  ) {}

  findById(id: string): Promise<Order | null> {
    return this.repository.findOne({
      where: { id },
      relations: {
        items: true,
        payments: true,
      },
      order: {
        items: { id: 'ASC' },
        payments: { createdAt: 'DESC' },
      },
    });
  }

  save(order: Order): Promise<Order> {
    return this.repository.save(order);
  }
}
