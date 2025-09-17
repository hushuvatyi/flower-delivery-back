import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateShopProductDto {
  @IsString()
  shopId: string;

  @IsString()
  catalogProductId: string;
  @IsNumber()
  price: number;
  @IsOptional()
  @IsNumber()
  stock?: number;
}
