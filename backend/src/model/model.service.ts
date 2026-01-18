import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';

@Injectable()
export class ModelService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateModelDto) {
    //todo sprawdzenie czy brandId istnieje
    return this.prisma.model.create({
      data: dto,
      include: { brand: true },
    });
  }

  async findAll() {
    return this.prisma.model.findMany({
      include: { brand: true },
    });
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

  async update(id: number, dto: UpdateModelDto) {
    await this.findOne(id); // rzuci NotFoundException

    return this.prisma.model.update({
      where: { id },
      data: dto,
      include: { brand: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id); // rzuci NotFoundException

    return this.prisma.model.delete({
      where: { id },
    });
  }
}
