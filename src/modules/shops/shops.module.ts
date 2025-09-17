import { Module } from '@nestjs/common';
import { ShopsService } from './shops.service';
import { ShopsController } from './shops.controller';
import { Shop } from 'src/common/entities/shop.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShopProduct } from 'src/common/entities/shop-product.entity';
import { ShopProductsService } from '../shop-products/shop-products.service';

@Module({
  imports: [TypeOrmModule.forFeature([Shop, ShopProduct])],
  controllers: [ShopsController],
  providers: [ShopsService, ShopProductsService],
})
export class ShopsModule {}
