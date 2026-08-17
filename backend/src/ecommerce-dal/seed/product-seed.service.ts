import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ProductRepository } from '../repositories/product.repository';

@Injectable()
export class ProductSeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(ProductSeedService.name);

  constructor(private readonly products: ProductRepository) {}

  async onApplicationBootstrap() {
    const count = await this.products.count();
    if (count > 0) return;

    await this.products.saveMany([
      {
        name: '城市通勤背包',
        description: '防泼水面料、独立电脑仓和轻量背负系统，适合日常通勤。',
        price: 299,
        stock: 36,
        imageUrl: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80',
        active: true,
      },
      {
        name: '机械键盘',
        description: '热插拔轴体、三模连接和紧凑配列，兼顾办公与游戏。',
        price: 459,
        stock: 24,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
        active: true,
      },
      {
        name: '降噪耳机',
        description: '自适应主动降噪、长续航电池和低延迟模式。',
        price: 699,
        stock: 18,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
        active: true,
      },
      {
        name: '智能保温杯',
        description: '温度显示、316 不锈钢内胆和全天候保温。',
        price: 129,
        stock: 52,
        imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80',
        active: true,
      },
      {
        name: '桌面氛围灯',
        description: '多色温调节、触控开关和柔和漫射光源。',
        price: 189,
        stock: 31,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
        active: true,
      },
      {
        name: '人体工学鼠标',
        description: '侧握姿态、静音按键和可调 DPI，减轻长时间办公疲劳。',
        price: 159,
        stock: 43,
        imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80',
        active: true,
      },
    ]);

    this.logger.log('Seeded initial product catalog');
  }
}
