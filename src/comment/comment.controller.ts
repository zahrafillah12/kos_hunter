import { Controller, Post, Put, Body, Param } from '@nestjs/common'
import { CommentService } from './comment.service'

@Controller('comment')
export class CommentController {
  constructor(private service: CommentService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body)
  }

  @Put(':id/reply')
  reply(@Param('id') id: number, @Body('reply') reply: string) {
    return this.service.reply(id, reply)
  }
}