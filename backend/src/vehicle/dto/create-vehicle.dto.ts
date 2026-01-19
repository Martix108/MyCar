import { IsNotEmpty, IsInt, IsEnum, IsString, Min, Max } from 'class-validator';
import {
  Fuel,
  Gearbox,
  BodyType,
  DriveMode,
  Color,
} from '../../generated/prisma/enums';

export class CreateVehicleDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsInt()
  @IsNotEmpty()
  @Min(0)
  price: number;

  @IsEnum(Fuel)
  @IsNotEmpty()
  fuel: Fuel;

  @IsInt()
  @IsNotEmpty()
  @Min(0)
  mileage: number;

  @IsEnum(Gearbox)
  @IsNotEmpty()
  gearbox: Gearbox;

  @IsEnum(BodyType)
  @IsNotEmpty()
  bodyType: BodyType;

  @IsInt()
  @Min(1900)
  @IsNotEmpty()
  @Max(new Date().getFullYear() + 1)
  year: number;

  @IsEnum(DriveMode)
  @IsNotEmpty()
  driveMode: DriveMode;

  @IsEnum(Color)
  @IsNotEmpty()
  color: Color;

  @IsInt()
  @IsNotEmpty()
  brandId: number;

  @IsInt()
  @IsNotEmpty()
  modelId: number;

  @IsInt()
  @IsNotEmpty()
  locationId: number;
}
