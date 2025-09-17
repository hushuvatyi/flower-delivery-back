import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateShopDto } from '../../common/dtos/create-shop.dto';
import { UpdateShopDto } from '../../common/dtos/update-shop.dto';
import { Shop } from 'src/common/entities/shop.entity';

@Injectable()
export class ShopsService {
  constructor(@InjectRepository(Shop) private shopsRepo: Repository<Shop>) {}

  create(createShopDto: CreateShopDto) {
    const shop = this.shopsRepo.create(createShopDto);
    return this.shopsRepo.save(shop);
  }

  findAll() {
    return this.shopsRepo.find();
  }

  findOne(id: string) {
    return this.shopsRepo.findOne({
      where: { id },
      relations: ['shopProducts', 'shopProducts.catalogProduct'],
    });
  }

  update(id: string, updateShopDto: UpdateShopDto) {
    return this.shopsRepo.update(id, updateShopDto);
  }

  remove(id: string) {
    return this.shopsRepo.delete(id);
  }
}
