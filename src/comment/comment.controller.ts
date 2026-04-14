import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common'
import { CommentService } from './comment.service'
import { CreateCommentDto } from './dto/create-comment.dto'
import { UpdateCommentDto } from './dto/update-comment.dto'

@Controller('comment')
export class CommentController {
  constructor(private service: CommentService) {}

  @Post()
  create(@Body() dto: CreateCommentDto) {
    return this.service.create(dto)
  }

  @Get()
  findAll() {
    return this.service.findAll()
  }

  // reply dari owner
  @Put(':id/reply')
  reply(@Param('id') id: string, @Body() dto: UpdateCommentDto) {
    return this.service.reply(Number(id), dto)
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(Number(id))
  }
}