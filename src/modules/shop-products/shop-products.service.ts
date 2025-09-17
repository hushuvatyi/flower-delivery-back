import { Injectable } from '@nestjs/common';
import { CreateShopProductDto } from '../../common/dtos/create-shop-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ShopProduct } from 'src/common/entities/shop-product.entity';

@Injectable()
export class ShopProductsService {
  constructor(
    @InjectRepository(ShopProduct)
    private shopProductsRepo: Repository<ShopProduct>,
  ) {}

  create(createShopProductDto: CreateShopProductDto) {
    const shopProduct = this.shopProductsRepo.create(createShopProductDto);
    return this.shopProductsRepo.save(shopProduct);
  }

  getProducts(shopId: string) {
    return this.shopProductsRepo.find({
      where: { shop: { id: shopId } },
      relations: ['catalogProduct'],
    });
  }

  remove(id: string) {
    return this.shopProductsRepo.delete(id);
  }
}
