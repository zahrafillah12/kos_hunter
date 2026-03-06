import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class CommentService {
  constructor(private prisma: PrismaService) {}

  create(data) {
    return this.prisma.comment.create({ data })
  }

  reply(id: number, reply: string) {
    return this.prisma.comment.update({
      where: { id: Number(id) },
      data: { reply },
    })
  }
}