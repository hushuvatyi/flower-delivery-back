import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Shop } from './shop.entity';
import { CatalogProduct } from './catalog-product.entity';

@Entity('shop_products')
export class ShopProduct {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Shop, (shop) => shop.shopProducts, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'shopId' })
  shop: Shop;

  @ManyToOne(() => CatalogProduct, (cp) => cp.shopProducts, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'catalogProductId' })
  catalogProduct: CatalogProduct;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column('int', { default: 0 })
  stock: number;

  @Column({ default: false })
  isFeatured: boolean;
}
