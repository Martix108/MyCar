import { IsOptional, IsInt, IsEnum, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import {
  Fuel,
  Gearbox,
  BodyType,
  DriveMode,
  Color,
} from '../../generated/prisma/enums';

export class SearchVehicleQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  brandId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  modelId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  locationId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  priceFrom?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  priceTo?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  mileageFrom?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  mileageTo?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  yearFrom?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  yearTo?: number;

  @IsOptional()
  @IsEnum(Fuel)
  fuel?: Fuel;

  @IsOptional()
  @IsEnum(Gearbox)
  gearbox?: Gearbox;

  @IsOptional()
  @IsEnum(BodyType)
  bodyType?: BodyType;

  @IsOptional()
  @IsEnum(DriveMode)
  driveMode?: DriveMode;

  @IsOptional()
  @IsEnum(Color)
  color?: Color;
}
