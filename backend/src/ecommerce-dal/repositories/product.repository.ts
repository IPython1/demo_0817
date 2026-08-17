import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Product } from '../entities/product.entity';

@Injectable()
export class ProductRepository {
  constructor(
    @InjectRepository(Product)
    private readonly repository: Repository<Product>,
  ) {}

  findActive(): Promise<Product[]> {
    return this.repository.find({
      where: { active: true },
      order: { id: 'ASC' },
    });
  }

  findActiveById(id: number): Promise<Product | null> {
    return this.repository.findOne({ where: { id, active: true } });
  }

  findActiveByIds(ids: number[]): Promise<Product[]> {
    return this.repository.find({ where: { id: In(ids), active: true } });
  }

  count(): Promise<number> {
    return this.repository.count();
  }

  saveMany(products: Partial<Product>[]): Promise<Product[]> {
    return this.repository.save(products);
  }
}
