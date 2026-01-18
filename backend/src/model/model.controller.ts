import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { ModelService } from './model.service';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { ModelResponseDto } from './dto/model-response.dto';

@Controller('models')
@UseInterceptors(ClassSerializerInterceptor)
export class ModelController {
  constructor(private readonly modelService: ModelService) {}

  @Post()
  async create(@Body() dto: CreateModelDto) {
    const model = await this.modelService.create(dto);
    return new ModelResponseDto(model);
  }

  @Get()
  async findAll() {
    const models = await this.modelService.findAll();
    return models.map((m) => new ModelResponseDto(m));
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const model = await this.modelService.findOne(+id);
    return new ModelResponseDto(model);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateModelDto) {
    const model = await this.modelService.update(+id, dto);
    return new ModelResponseDto(model);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.modelService.remove(+id);
  }
}
