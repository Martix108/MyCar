import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseInterceptors,
  UseGuards,
  ClassSerializerInterceptor,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ModelService } from './model.service';
import { CreateModelDto } from './dto/create-model.dto';
import { ModelResponseDto } from './dto/model-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@Controller('models')
@UseInterceptors(ClassSerializerInterceptor)
export class ModelController {
  constructor(private readonly modelService: ModelService) {}

  @Post()
  @UseGuards(JwtAuthGuard, AdminGuard)
  async create(@Body() dto: CreateModelDto) {
    const model = await this.modelService.create(dto);
    return new ModelResponseDto(model);
  }

  @Get()
  async findAll(@Query('brandId') brandId?: string) {
    const models = await this.modelService.findAll(
      brandId ? Number(brandId) : undefined,
    );
    return models.map((m) => new ModelResponseDto(m));
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const model = await this.modelService.findOne(id);
    return new ModelResponseDto(model);
  }
}
