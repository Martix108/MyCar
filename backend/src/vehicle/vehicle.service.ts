import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VehicleService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createVehicleDto: CreateVehicleDto, userId: number) {
    const [brand, model, location] = await Promise.all([
      this.prisma.brand.findUnique({ where: { id: createVehicleDto.brandId } }),
      this.prisma.model.findUnique({ where: { id: createVehicleDto.modelId } }),
      this.prisma.location.findUnique({
        where: { id: createVehicleDto.locationId },
      }),
    ]);

    if (!brand || !model || !location) {
      throw new BadRequestException('Invalid brand, model or location');
    }

    return this.prisma.vehicle.create({
      data: {
        ...createVehicleDto,
        userId,
      },
    });
  }

  async findAll() {
    return this.prisma.vehicle.findMany({
      include: {
        brand: true,
        model: true,
        location: true,
        photos: {
          where: { isMain: true },
        },
      },
    });
  }

  async findOne(id: number) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id },
      include: {
        brand: true,
        model: true,
        location: true,
        photos: true,
        likes: true,
      },
    });

    if (!vehicle) {
      throw new NotFoundException(`Vehicle with id ${id} not found`);
    }

    return vehicle;
  }

  async update(id: number, updateVehicleDto: UpdateVehicleDto, userId: number) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id },
    });

    if (!vehicle) {
      throw new NotFoundException('Vehicle not found');
    }

    if (vehicle.userId !== userId) {
      throw new ForbiddenException('You do not own this vehicle');
    }

    return this.prisma.vehicle.update({
      where: { id },
      data: updateVehicleDto,
    });
  }

  async remove(id: number, userId: number) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id },
    });

    if (!vehicle) {
      throw new NotFoundException('Vehicle not found');
    }

    if (vehicle.userId !== userId) {
      throw new ForbiddenException('You do not own this vehicle');
    }

    return this.prisma.vehicle.delete({
      where: { id },
    });
  }
}
