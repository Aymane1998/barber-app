import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { BarbersService } from './barbers.service';

@Controller('barbers')
export class BarbersController {
  constructor(private barberService: BarbersService) {}
  @Get()
  findAll() {
    return this.barberService.findAll();
  }
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.barberService.findOne(Number(id));
  }
  @Post()
  create(@Body() body: { userId: number; bio: string; avatarUrl: string }) {
    return this.barberService.create(body);
  }
}
