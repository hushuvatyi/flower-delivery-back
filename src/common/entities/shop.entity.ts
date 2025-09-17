import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ShopProduct } from './shop-product.entity';

@Entity('shops')
export class Shop {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  email: string;

  @Column('float', { nullable: true })
  lat: number;

  @Column('float', { nullable: true })
  lng: number;

  @OneToMany(() => ShopProduct, (sp) => sp.shop)
  shopProducts: ShopProduct[];
}
