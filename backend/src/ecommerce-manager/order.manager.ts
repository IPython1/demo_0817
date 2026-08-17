import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, In } from 'typeorm';
import { OrderStatus } from '../ecommerce-common/enums/order-status.enum';
import { OrderItem } from '../ecommerce-dal/entities/order-item.entity';
import { Order } from '../ecommerce-dal/entities/order.entity';
import { Product } from '../ecommerce-dal/entities/product.entity';
import { OrderRepository } from '../ecommerce-dal/repositories/order.repository';
import { ProductCacheService } from '../ecommerce-sal/product-cache.service';

export interface CreateOrderCommand {
  buyerName: string;
  buyerPhone: string;
  buyerAddress: string;
  items: Array<{
    productId: number;
    quantity: number;
  }>;
}

@Injectable()
export class OrderManager {
  constructor(
    private readonly dataSource: DataSource,
    private readonly orders: OrderRepository,
    private readonly cache: ProductCacheService,
  ) {}

  async createOrder(command: CreateOrderCommand) {
    if (!command.items.length) {
      throw new BadRequestException('Order items cannot be empty');
    }

    const quantityByProduct = new Map<number, number>();
    for (const item of command.items) {
      if (!Number.isInteger(item.productId) || item.productId <= 0 || !Number.isInteger(item.quantity) || item.quantity <= 0) {
        throw new BadRequestException('Order item must contain valid productId and quantity');
      }
      quantityByProduct.set(item.productId, (quantityByProduct.get(item.productId) || 0) + item.quantity);
    }

    const productIds = [...quantityByProduct.keys()];

    const order = await this.dataSource.transaction(async (manager) => {
      const productRepository = manager.getRepository(Product);
      const orderRepository = manager.getRepository(Order);
      const itemRepository = manager.getRepository(OrderItem);
      const products = await productRepository.find({
        where: { id: In(productIds), active: true },
      });

      if (products.length !== productIds.length) {
        throw new BadRequestException('Product does not exist');
      }

      let totalAmount = 0;
      for (const product of products) {
        const quantity = quantityByProduct.get(product.id) || 0;
        if (product.stock < quantity) {
          throw new BadRequestException(`${product.name} stock is insufficient`);
        }
        totalAmount += product.price * quantity;
        product.stock -= quantity;
      }

      const savedOrder = await orderRepository.save(
        orderRepository.create({
          buyerName: command.buyerName,
          buyerPhone: command.buyerPhone,
          buyerAddress: command.buyerAddress,
          status: OrderStatus.PendingPayment,
          totalAmount: Number(totalAmount.toFixed(2)),
          paidAt: null,
        }),
      );

      await itemRepository.save(
        products.map((product) => {
          const quantity = quantityByProduct.get(product.id) || 0;
          return itemRepository.create({
            order: savedOrder,
            productId: product.id,
            productName: product.name,
            productImageUrl: product.imageUrl,
            unitPrice: product.price,
            quantity,
            subtotal: Number((product.price * quantity).toFixed(2)),
          });
        }),
      );

      await productRepository.save(products);

      return orderRepository.findOneOrFail({
        where: { id: savedOrder.id },
        relations: {
          items: true,
          payments: true,
        },
      });
    });

    await this.cache.invalidateProducts(productIds);
    return order;
  }

  async getOrder(id: string) {
    const order = await this.orders.findById(id);
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }
}
