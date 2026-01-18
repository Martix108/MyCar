import { Expose } from 'class-transformer';
import { Model } from '../../generated/prisma/client';

@Expose()
export class ModelResponseDto {
  id: number;
  name: string;
  brandId: number;
  brandName: string | null;

  constructor(model: Model & { brand?: { name: string } }) {
    this.id = model.id;
    this.name = model.name;
    this.brandId = model.brandId;
    this.brandName = model.brand?.name ?? null;
  }
}
