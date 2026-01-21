import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe, Query, UseGuards, UseInterceptors, ClassSerializerInterceptor } from '@nestjs/common';
import { LikeService } from './like.service';
import { CreateLikeDto } from './dto/create-like.dto';
import { LikeResponseDto } from './dto/like-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('likes')
@UseInterceptors(ClassSerializerInterceptor)
@UseGuards(JwtAuthGuard)
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post()
  async create(
    @CurrentUser() user: Express.RequestUser,
    @Body() dto: CreateLikeDto,
  ) {
    const like = await this.likeService.create(user.userId, dto);
    return new LikeResponseDto(like);
  }

  @Get()
  async findAll(
    @Query('userId') userId?: string,
    @Query('vehicleId') vehicleId?: string,
  ) {
    const likes = await this.likeService.findAll(
      userId ? Number(userId) : undefined,
      vehicleId ? Number(vehicleId) : undefined,
    );

    return likes.map((l) => new LikeResponseDto(l));
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const like = await this.likeService.findOne(id);
    return new LikeResponseDto(like);
  }

  @Delete(':vehicleId')
  async remove(
    @CurrentUser() user: Express.RequestUser,
    @Param('vehicleId', ParseIntPipe) vehicleId: number,
  ) {
    const like = await this.likeService.remove(user.userId, vehicleId);
    return new LikeResponseDto(like);
  }
}
