import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBarberDTO } from './barbers.types';

@Injectable()
export class BarbersService {
  constructor(private prisma: PrismaService) {}
  async findAll() {
    return await this.prisma.barber.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            createdAt: true,
          },
        },
      },
    });
  }
  async findOne(id: number) {
    return await this.prisma.barber.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            createdAt: true,
          },
        },
        services: true,
      },
    });
  }

  async create(data: CreateBarberDTO) {
    return await this.prisma.barber.create({
      data: {
        userId: data.userId,
        bio: data.bio,
        avatarUrl: data.avatarUrl,
      },
    });
  }
}
