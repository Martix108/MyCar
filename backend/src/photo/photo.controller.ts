import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { PhotoService } from './photo.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ImageUploadPipe } from './pipes/image-upload.pipe';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('vehicle/:vehicleId/photos')
@UseGuards(JwtAuthGuard)
export class PhotoController {
  constructor(private readonly photoService: PhotoService) {}

  @Post()
  @UseInterceptors(FilesInterceptor('files', 10))
  async uploadPhotos(
    @Param('vehicleId', ParseIntPipe) vehicleId: number,
    @UploadedFiles(ImageUploadPipe) files: Express.Multer.File[],
    @CurrentUser() user: Express.RequestUser,
  ) {
    return this.photoService.uploadPhotos(vehicleId, files, user.userId);
  }

  @Delete()
  async deleteAllPhotosForVehicle(
    @Param('vehicleId', ParseIntPipe) vehicleId: number,
    @CurrentUser() user: Express.RequestUser,
  ) {
    await this.photoService.deleteAllPhotosForVehicle(vehicleId, user.userId);
    return { message: 'All photos deleted successfully' };
  }

  @Get()
  async getAllPhotos(@Param('vehicleId', ParseIntPipe) vehicleId: number) {
    return this.photoService.getAllPhotos(vehicleId);
  }

  @Get('main')
  async getMainPhoto(@Param('vehicleId', ParseIntPipe) vehicleId: number) {
    return this.photoService.getMainPhoto(vehicleId);
  }
}
