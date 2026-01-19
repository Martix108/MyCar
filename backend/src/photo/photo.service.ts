import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import * as path from 'path';
import * as fs from 'fs/promises';
import sharp from 'sharp';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PhotoService {
  private readonly logger = new Logger(PhotoService.name);
  constructor(private readonly prisma: PrismaService) {}

  async uploadPhotos(
    vehicleId: number,
    files: Array<Express.Multer.File>,
    userId: number,
  ) {
    if (!files.length) {
      throw new BadRequestException('No files uploaded');
    }

    // czy vehicle należy do user
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id: vehicleId },
    });

    if (!vehicle || vehicle.userId !== userId) {
      throw new ForbiddenException();
    }

    const uploadDir = path.join('uploads', 'vehicles', String(vehicleId));
    await fs.mkdir(uploadDir, { recursive: true });

    const photosData: {
      url: string;
      isMain: boolean;
      vehicleId: number;
    }[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const filename = `${Date.now()}-${i}.png`;
      const filepath = path.join(uploadDir, filename);

      const fileBuffer: Buffer = file.buffer;
      const buffer = await sharp(fileBuffer)
        .resize(1200, 800, { fit: 'inside', withoutEnlargement: true })
        .png()
        .toBuffer();

      await fs.writeFile(filepath, buffer);

      photosData.push({
        url: `/uploads/vehicles/${vehicleId}/${filename}`,
        isMain: i === 0,
        vehicleId,
      });
    }

    await this.prisma.photo.createMany({
      data: photosData,
    });

    return this.prisma.photo.findMany({
      where: { vehicleId },
      orderBy: { isMain: 'desc' },
    });
  }

  async deleteAllPhotosForVehicle(vehicleId: number, userId: number) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id: vehicleId },
      include: { photos: true },
    });

    if (!vehicle) throw new NotFoundException('Vehicle not found');

    if (vehicle.userId !== userId) {
      throw new ForbiddenException(
        'You do not have access to delete these photos',
      );
    }

    const uploadDir = path.join('uploads', 'vehicles', String(vehicleId));

    for (const photo of vehicle.photos) {
      const filepath = path.join(uploadDir, path.basename(photo.url));
      try {
        await fs.unlink(filepath);
      } catch (e) {
        this.logger.warn(`Failed to delete file: ${filepath}`, e);
      }
    }

    await this.prisma.photo.deleteMany({
      where: { vehicleId },
    });
  }

  async getAllPhotos(vehicleId: number) {
    return this.prisma.photo.findMany({
      where: { vehicleId },
      orderBy: { isMain: 'desc' },
    });
  }

  async getMainPhoto(vehicleId: number) {
    const mainPhoto = await this.prisma.photo.findFirst({
      where: { vehicleId, isMain: true },
    });
    if (!mainPhoto) throw new NotFoundException('Main photo not found');
    return mainPhoto;
  }

  async getPhotoPath(photoId: number): Promise<string> {
    const photo = await this.prisma.photo.findUnique({
      where: { id: photoId },
    });
    if (!photo) throw new NotFoundException('Photo not found');

    const filePath = path.join(process.cwd(), photo.url);

    // upewnienie się, że plik istnieje
    try {
      await fs.access(filePath);
    } catch {
      throw new NotFoundException('Photo file not found');
    }

    return filePath;
  }
}
