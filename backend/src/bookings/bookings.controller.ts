import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { BookingsService } from './bookings.service';

@Controller('bookings')
export class BookingsController {
  constructor(private bookingService: BookingsService) {}
  @Get()
  findAll() {
    return this.bookingService.findAll();
  }
  @Get('client/:clientId')
  findOne(@Param('clientId') id: number) {
    return this.bookingService.findByClientId(Number(id));
  }
  @Post()
  create(
    @Body()
    body: {
      clientId: number;
      barberId: number;
      serviceId: number;
      bookingDate: string;
    },
  ) {
    return this.bookingService.create(body);
  }
}
