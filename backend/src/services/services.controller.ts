import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ServicesService } from './services.service';

@Controller('services')
export class ServicesController {
  constructor(private servicesService: ServicesService) {}
  @Get(':barberId')
  findOne(@Param('barberId') barberId: number) {
    return this.servicesService.FindBarberById(Number(barberId));
  }
  @Post()
  create(
    @Body()
    body: {
      barberId: number;
      name: string;
      duration: number;
      price: number;
    },
  ) {
    return this.servicesService.create(body);
  }
}
