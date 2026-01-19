import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('vehicles')
export class VehicleController {
  constructor(private readonly vehicleService: VehicleService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Body() createVehicleDto: CreateVehicleDto,
    @CurrentUser() user: Express.RequestUser,
  ) {
    return this.vehicleService.create(createVehicleDto, user.userId);
  }

  @Get()
  findAll() {
    return this.vehicleService.findAll();
  }

  @Get('random')
  async getRandom() {
    return this.vehicleService.findRandom();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.vehicleService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateVehicleDto: UpdateVehicleDto,
    @CurrentUser() user: Express.RequestUser,
  ) {
    return this.vehicleService.update(id, updateVehicleDto, user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: Express.RequestUser,
  ) {
    return this.vehicleService.remove(id, user.userId);
  }
}
