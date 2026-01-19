import { IsOptional, IsInt, IsEnum, IsString, Min, Max } from 'class-validator';
import {
  Fuel,
  Gearbox,
  BodyType,
  DriveMode,
  Color,
} from '../../generated/prisma/enums';

export class UpdateVehicleDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  price?: number;

  @IsOptional()
  @IsEnum(Fuel)
  fuel?: Fuel;

  @IsOptional()
  @IsInt()
  mileage?: number;

  @IsOptional()
  @IsEnum(Gearbox)
  gearbox?: Gearbox;

  @IsOptional()
  @IsEnum(BodyType)
  bodyType?: BodyType;

  @IsOptional()
  @IsInt()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  year?: number;

  @IsOptional()
  @IsEnum(DriveMode)
  driveMode?: DriveMode;

  @IsOptional()
  @IsEnum(Color)
  color?: Color;
}
