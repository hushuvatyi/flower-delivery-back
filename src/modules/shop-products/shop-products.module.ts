import { Module } from '@nestjs/common';
import { ShopProductsService } from './shop-products.service';
import { ShopProductsController } from './shop-products.controller';
import { ShopProduct } from 'src/common/entities/shop-product.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogProduct } from 'src/common/entities/catalog-product.entity';
import { Shop } from 'src/common/entities/shop.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ShopProduct, CatalogProduct, Shop])],
  controllers: [ShopProductsController],
  providers: [ShopProductsService],
})
export class ShopProductsModule {}
