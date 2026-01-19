import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateModelDto } from './dto/create-model.dto';

@Injectable()
export class ModelService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateModelDto) {
    const brand = await this.prisma.brand.findUnique({
      where: { id: dto.brandId },
    });

    if (!brand) {
      throw new BadRequestException('Brand does not exist');
    }

    const existingModel = await this.prisma.model.findFirst({
      where: {
        name: dto.name,
        brandId: dto.brandId,
      },
    });

    if (existingModel) {
      throw new ConflictException(
        'Model with this name already exists for this brand',
      );
    }

    return this.prisma.model.create({
      data: dto,
      include: { brand: true },
    });
  }

  async findAll(brandId?: number) {
    const models = await this.prisma.model.findMany({
      where: brandId ? { brandId } : undefined,
      include: { brand: true },
      orderBy: { name: 'asc' },
    });

    if (brandId && models.length === 0) {
      throw new NotFoundException('No models found for this brand');
    }

    return models;
  }

  async findOne(id: number) {
    const model = await this.prisma.model.findUnique({
      where: { id },
      include: { brand: true },
    });

    if (!model) {
      throw new NotFoundException('Model not found');
    }

    return model;
  }
}
