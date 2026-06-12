import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBookingDTO } from './bookings.types';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}
  async findAll() {
    return await this.prisma.booking.findMany({
      include: {
        barber: {
          select: {
            id: true,
            userId: true,
            bio: true,
          },
        },
        service: {
          select: {
            id: true,
            name: true,
            price: true,
            duration: true,
          },
        },
        client: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }
  async findByClientId(clientId: number) {
    return await this.prisma.booking.findMany({
      where: { clientId },
      include: {
        barber: {
          select: { id: true, bio: true },
        },
        service: {
          select: { id: true, name: true, price: true, duration: true },
        },
      },
    });
  }
  async create(data: CreateBookingDTO) {
    return await this.prisma.booking.create({
      data: {
        clientId: data.clientId,
        barberId: data.barberId,
        serviceId: data.serviceId,
        bookingDate: data.bookingDate,
        status: 'PENDING',
      },
    });
  }
}
