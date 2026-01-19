import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LocationService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateLocationDto) {
    const existingLocation = await this.prisma.location.findFirst({
      where: { city: dto.city },
    });

    if (existingLocation) {
      throw new ConflictException('Location with this city already exists');
    }

    return this.prisma.location.create({
      data: dto,
    });
  }

  async findAll() {
    return this.prisma.location.findMany({
      orderBy: { city: 'asc' },
    });
  }

  async findOne(id: number) {
    const location = await this.prisma.location.findUnique({
      where: { id },
    });

    if (!location) {
      throw new NotFoundException('Location not found');
    }

    return location;
  }
}
