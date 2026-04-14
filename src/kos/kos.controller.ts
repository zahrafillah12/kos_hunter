import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common'
import { KosService } from './kos.service'
import { CreateKosDto } from './dto/create-kos.dto'
import { UpdateKosDto } from './dto/update-kos.dto'

@Controller('kos')
export class KosController {
  constructor(private service: KosService) {}

  @Post()
  create(@Body() dto: CreateKosDto) {
    return this.service.create(dto)
  }

  @Get()
  findAll(@Query('gender') gender?: string) {
    return this.service.findAll(gender)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id))
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateKosDto) {
    return this.service.update(Number(id), dto)
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(Number(id))
  }
}