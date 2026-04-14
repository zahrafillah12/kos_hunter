import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common'
import { BookingService } from './booking.service'
import { CreateBookingDto } from './dto/create-booking.dto'
import { UpdateBookingDto } from './dto/update-booking.dto'

@Controller('booking')
export class BookingController {
  constructor(private service: BookingService) {}

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.service.create(dto)
  }

  @Get()
  findAll() {
    return this.service.findAll()
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateBookingDto) {
    return this.service.update(Number(id), dto)
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(Number(id))
  }
}