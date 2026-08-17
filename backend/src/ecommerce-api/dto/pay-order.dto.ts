import { IsOptional, IsString, Length } from 'class-validator';

export class PayOrderDto {
  @IsString()
  @Length(10, 80)
  orderId: string;

  @IsOptional()
  @IsString()
  @Length(3, 32)
  channel?: string;
}
