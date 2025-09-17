import { Controller, Post, Body, Param, Delete } from '@nestjs/common';
import { ShopProductsService } from './shop-products.service';
import { CreateShopProductDto } from '../../common/dtos/create-shop-product.dto';

@Controller('shop-products')
export class ShopProductsController {
  constructor(private readonly shopProductsService: ShopProductsService) {}

  @Post()
  create(@Body() createShopProductDto: CreateShopProductDto) {
    return this.shopProductsService.create(createShopProductDto);
  }

  // @Get(':shopId')
  // getAll(@Param('shopId') shopId: string) {
  //   return this.shopProductsService.getProducts(shopId);
  // }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.shopProductsService.remove(id);
  }
}
