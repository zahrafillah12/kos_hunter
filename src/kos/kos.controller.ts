import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common'
import { KosService } from './kos.service'

@Controller('kos')
export class KosController {
  constructor(private service: KosService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body)
  }

  @Get()
  findAll(@Query('gender') gender?: string) {
    return this.service.findAll(gender)
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body) {
    return this.service.update(id, body)
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.service.delete(id)
  }
}