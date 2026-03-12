import { Controller, Post, Body, UseGuards, Param } from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('sessions')
export class SessionsController {
  constructor(private sessionsService: SessionsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  createSession(@Body() body: any) {
    return this.sessionsService.createSession(body);
  }

  @Post(':id/summarize')
  summarize(@Param('id') id: number) {
    return this.sessionsService.summarizeSession(id);
  }
}
