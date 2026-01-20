import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { PrismaService } from '../prisma/prisma.service';
import { SearchVehicleQueryDto } from './dto/search-vehicle-query.dto';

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
        user: {
          select: { id: true, name: true }, // <-- dodane
        },
      },
    });
  }

  async findRandom() {
    const count = await this.prisma.vehicle.count();

    if (count === 0) {
      throw new NotFoundException('No vehicles found');
    }

    const randomIndex = Math.floor(Math.random() * count);

    const vehicle = await this.prisma.vehicle.findFirst({
      skip: randomIndex,
      include: {
        brand: true,
        model: true,
        location: true,
        photos: {
          where: { isMain: true },
        },
      },
    });

    if (!vehicle) {
      throw new NotFoundException('Vehicle not found');
    }

    // Wyciągamy główne zdjęcie
    const mainPhoto = vehicle.photos[0];

    return {
      id: vehicle.id,
      price: vehicle.price,
      mileage: vehicle.mileage,
      year: vehicle.year,
      mainPhotoId: mainPhoto?.id || null,
      brand: vehicle.brand,
      model: vehicle.model,
    };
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
        user: { select: { id: true, name: true } },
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

  async search(query: Partial<SearchVehicleQueryDto> = {}) {
    const {
      brandId,
      modelId,
      locationId,
      fuel,
      gearbox,
      bodyType,
      driveMode,
      color,
      priceFrom,
      priceTo,
      mileageFrom,
      mileageTo,
      yearFrom,
      yearTo,
    } = query;

    type VehicleWhere = NonNullable<
      Parameters<typeof this.prisma.vehicle.findMany>[0]
    >['where'];

    const where: VehicleWhere = {
      brandId: brandId ? Number(brandId) : undefined,
      modelId: modelId ? Number(modelId) : undefined,
      locationId: locationId ? Number(locationId) : undefined,
      fuel: fuel || undefined,
      gearbox: gearbox || undefined,
      bodyType: bodyType || undefined,
      driveMode: driveMode || undefined,
      color: color || undefined,
      price:
        priceFrom || priceTo
          ? {
              gte: priceFrom ? Number(priceFrom) : undefined,
              lte: priceTo ? Number(priceTo) : undefined,
            }
          : undefined,
      mileage:
        mileageFrom || mileageTo
          ? {
              gte: mileageFrom ? Number(mileageFrom) : undefined,
              lte: mileageTo ? Number(mileageTo) : undefined,
            }
          : undefined,
      year:
        yearFrom || yearTo
          ? {
              gte: yearFrom ? Number(yearFrom) : undefined,
              lte: yearTo ? Number(yearTo) : undefined,
            }
          : undefined,
    };

    return this.prisma.vehicle.findMany({
      where,
      include: {
        brand: true,
        model: true,
        location: true,
        photos: { where: { isMain: true } },
        user: { select: { id: true, name: true } },
      },
    });
  }
}
