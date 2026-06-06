import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateServiceDTO } from './services.types';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}
  async FindBarberById(barberId: number) {
    return await this.prisma.service.findMany({
      where: { barberId },
    });
  }

  async create(data: CreateServiceDTO) {
    return await this.prisma.service.create({
      data: {
        barberId: data.barberId,
        name: data.name,
        duration: data.duration,
        price: data.price,
      },
    });
  }
}
