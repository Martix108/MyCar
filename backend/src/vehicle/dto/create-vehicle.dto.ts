import { IsNotEmpty, IsInt, IsEnum, IsString } from 'class-validator';
import {
  Fuel,
  Gearbox,
  BodyType,
  DriveMode,
  Color,
} from '../../generated/prisma/enums';

export class CreateVehicleDto {
  @IsString() @IsNotEmpty() title: string;
  @IsString() @IsNotEmpty() description: string;
  @IsInt() price: number;
  @IsEnum(Fuel) fuel: Fuel;
  @IsInt() mileage: number;
  @IsEnum(Gearbox) gearbox: Gearbox;
  @IsEnum(BodyType) bodyType: BodyType;
  @IsInt() year: number;
  @IsEnum(DriveMode) driveMode: DriveMode;
  @IsEnum(Color) color: Color;

  @IsInt() brandId: number;
  @IsInt() modelId: number;
  @IsInt() locationId: number;
  @IsInt() userId: number;
}
