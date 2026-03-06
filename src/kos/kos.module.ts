import { Injectable} from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { KosService } from './kos.service';

@Injectable()
export class KosService {
  constructor(private prisma: PrismaService) {}

  create(data) {
    return this.prisma.kos.create({ data })
  }

  findAll(gender?: string) {
    return this.prisma.kos.findMany({
      where: gender ? { gender } : {},
    })
  }

  update(id: number, data) {
    return this.prisma.kos.update({
      where: { id: Number(id) },
      data,
    })
  }

  delete(id: number) {
    return this.prisma.kos.delete({
      where: { id: Number(id) },
    })
  }
}