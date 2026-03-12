import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('lessons')
export class LessonsController {
  constructor(private lessonsService: LessonsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  createLesson(@Body() body: any, @Req() req: any) {
    const mentorId = req.user.id;

    return this.lessonsService.createLesson(body, mentorId);
  }
}
