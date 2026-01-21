import { IsInt, Min } from 'class-validator';

export class CreateLikeDto {
  @IsInt()
  @Min(1, { message: 'vehicleId must be a valid ID' })
  vehicleId: number;
}