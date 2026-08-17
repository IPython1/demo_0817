import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsInt, IsString, Length, Min, ValidateNested } from 'class-validator';

export class CreateOrderItemDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  productId: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @IsString()
  @Length(1, 80)
  buyerName: string;

  @IsString()
  @Length(6, 40)
  buyerPhone: string;

  @IsString()
  @Length(4, 300)
  buyerAddress: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
}
