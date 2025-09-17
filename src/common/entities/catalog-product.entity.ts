import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ShopProduct } from './shop-product.entity';

@Entity('catalog_products')
export class CatalogProduct {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: 'flower' })
  category: 'flower' | 'bouquet' | 'accessory' | 'service';

  @Column({ nullable: true })
  imageUrl: string;

  @OneToMany(() => ShopProduct, (sp) => sp.catalogProduct)
  shopProducts: ShopProduct[];
}
