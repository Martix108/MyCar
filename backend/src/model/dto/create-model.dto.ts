import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateModelDto {
  @IsString()
  @IsNotEmpty({ message: 'Model name is required' })
  name: string;

  @IsInt()
  @Min(1, { message: 'brandId must be a valid ID' })
  brandId: number;
}
