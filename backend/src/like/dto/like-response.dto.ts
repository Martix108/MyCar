import { Expose } from 'class-transformer';
import * as client from '../../generated/prisma/client';

@Expose()
export class LikeResponseDto {
  id: number;
  userId: number;
  vehicleId: number;

  constructor(like: client.Like) {
    this.id = like.id;
    this.userId = like.userId;
    this.vehicleId = like.vehicleId;
  }
}
