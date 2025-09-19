import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateOrderDto } from 'src/common/dtos/create-order.dto';
import { Order } from 'src/common/entities/order.entity';
import { Repository } from 'typeorm';
import { OrderItemsService } from '../order-items/order-items.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private ordersRepo: Repository<Order>,
    private orderItemsServece: OrderItemsService,
  ) {}

  private transformOrder(order: Order) {
    return {
      ...order,
      items: order.orderItems.map((i) => ({
        id: i.id,
        name: i.shopProduct.catalogProduct.name,
        quantity: i.quantity,
        price: i.unitPrice,
      })),
    };
  }

  async create(dto: CreateOrderDto) {
    try {
      const newOrder = this.ordersRepo.create(dto);
      await this.ordersRepo.save(newOrder);
      for (const item of dto.items) {
        console.log('item: ', item);
        await this.orderItemsServece.create({
          ...item,
          order: newOrder.id,
        });
      }
      return this.findOne(newOrder.id);
    } catch (error) {
      console.error('Error creating order: ', error);

      throw new Error('Could not create order', { cause: error });
    }
  }

  async findAll() {
    const ordersList = await this.ordersRepo.find({
      relations: [
        'orderItems',
        'orderItems.shopProduct',
        'orderItems.shopProduct.catalogProduct',
      ],
    });
    return ordersList.map((order) => this.transformOrder(order));
  }

  async findOne(id: string) {
    const order = await this.ordersRepo.findOne({
      where: { id },
      relations: [
        'orderItems',
        'orderItems.shopProduct',
        'orderItems.shopProduct.catalogProduct',
      ],
    });

    if (!order) {
      return new NotFoundException(`Order with id ${id} not found`);
    }
    return this.transformOrder(order);
  }
}
