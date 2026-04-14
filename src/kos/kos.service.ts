import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateKosDto } from './dto/create-kos.dto'
import { UpdateKosDto } from './dto/update-kos.dto'

@Injectable()
export class KosService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateKosDto) {
    return this.prisma.kos.create({
      data: dto,
    })
  }

  findAll(gender?: string) {
    return this.prisma.kos.findMany({
      where: gender ? { gender } : {},
      include: {
        owner: true,
      },
    })
  }

  findOne(id: number) {
    return this.prisma.kos.findUnique({
      where: { id },
      include: {
        owner: true,
        comment: true,
      },
    })
  }

  update(id: number, dto: UpdateKosDto) {
    return this.prisma.kos.update({
      where: { id },
      data: dto,
    })
  }

  delete(id: number) {
    return this.prisma.kos.delete({
      where: { id },
    })
  }
}