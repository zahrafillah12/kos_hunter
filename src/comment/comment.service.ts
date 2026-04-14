import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateCommentDto } from './dto/create-comment.dto'
import { UpdateCommentDto } from './dto/update-comment.dto'

@Injectable()
export class CommentService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateCommentDto) {
    return this.prisma.comment.create({
      data: dto,
    })
  }

  findAll() {
    return this.prisma.comment.findMany({
      include: {
        user: true,
        kos: true,
      },
    })
  }

  reply(id: number, dto: UpdateCommentDto) {
    return this.prisma.comment.update({
      where: { id },
      data: {
        reply: dto.reply,
      },
    })
  }

  delete(id: number) {
    return this.prisma.comment.delete({
      where: { id },
    })
  }
}