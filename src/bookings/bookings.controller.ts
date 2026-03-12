import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('bookings')
export class BookingsController {
  constructor(private bookingService: BookingsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  createBooking(@Body() body: any) {
    return this.bookingService.createBooking(body);
  }
}
