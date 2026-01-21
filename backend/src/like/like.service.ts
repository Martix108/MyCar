import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateLikeDto } from './dto/create-like.dto';
import {PrismaService} from '../prisma/prisma.service';

@Injectable()
export class LikeService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateLikeDto) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id: dto.vehicleId },
    });

    if (!vehicle) {
      throw new NotFoundException('Vehicle not found');
    }

    const existingLike = await this.prisma.like.findUnique({
      where: {
        userId_vehicleId: {
          userId,
          vehicleId: dto.vehicleId,
        },
      },
    });

    if (existingLike) {
      throw new ConflictException('Vehicle already liked');
    }

    return this.prisma.like.create({
      data: {
        userId,
        vehicleId: dto.vehicleId,
      },
    });
  }

  async findAll(userId?: number, vehicleId?: number) {
    return this.prisma.like.findMany({
      where: {
        userId,
        vehicleId,
      },
    });
  }

  async findOne(id: number) {
    const like = await this.prisma.like.findUnique({
      where: { id },
    });

    if (!like) {
      throw new NotFoundException('Like not found');
    }

    return like;
  }

  async remove(userId: number, vehicleId: number) {
    const like = await this.prisma.like.findUnique({
      where: {
        userId_vehicleId: {
          userId,
          vehicleId,
        },
      },
    });

    if (!like) {
      throw new NotFoundException('Like not found');
    }

    return this.prisma.like.delete({
      where: { id: like.id },
    });
  }
}
