import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateLocationDto {
  @IsString({ message: 'City name must be a string' })
  @IsNotEmpty({ message: 'City name is required' })
  @MinLength(2, { message: 'City name must be at least 2 characters long' })
  city: string;
}
