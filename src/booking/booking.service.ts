import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateBookingDto } from './dto/create-booking.dto'
import { UpdateBookingDto } from './dto/update-booking.dto'

@Injectable()
export class BookingService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateBookingDto) {
    return this.prisma.booking.create({
      data: dto,
    })
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: true,
        kos: true,
      },
    })
  }

  update(id: number, dto: UpdateBookingDto) {
    return this.prisma.booking.update({
      where: { id },
      data: dto,
    })
  }

  delete(id: number) {
    return this.prisma.booking.delete({
      where: { id },
    })
  }
}