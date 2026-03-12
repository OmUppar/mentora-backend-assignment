import { Controller, Post, Get, Body, Req, UseGuards } from '@nestjs/common';
import { StudentsService } from './students.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('students')
export class StudentsController {
  constructor(private studentsService: StudentsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  createStudent(@Body() body: any, @Req() req: any) {
    const parentId = req.user.id;

    return this.studentsService.createStudent(body, parentId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  getStudents(@Req() req: any) {
    const parentId = req.user.id;

    return this.studentsService.getStudents(parentId);
  }
}
