import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderItemDto } from 'src/common/dtos/create-order.dto';
import { OrderItem } from 'src/common/entities/order-item.entity';
import { Repository } from 'typeorm';

@Injectable()
export class OrderItemsService {
  constructor(
    @InjectRepository(OrderItem) private orderItemsRepo: Repository<OrderItem>,
  ) {}

  create(orderItemDto: OrderItemDto) {
    const { order, shopProductId, ...rest } = orderItemDto;
    const newOrderItem = this.orderItemsRepo.create({
      ...rest,
      order: { id: order },
      shopProduct: { id: shopProductId },
    });
    return this.orderItemsRepo.save(newOrderItem);
  }

  findByOrderId(orderId: string) {
    return this.orderItemsRepo.find({
      where: { order: { id: orderId } },
      relations: ['shopProduct', 'shopProduct.catalogProduct'],
    });
  }
}
