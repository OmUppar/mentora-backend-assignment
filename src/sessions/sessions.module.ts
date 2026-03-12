import { Module } from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { SessionsController } from './sessions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LlmModule } from '../llm/llm.module'; // ✅ import
import { Session } from './entities/session.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Session]),
    LlmModule, // ✅ ADD THIS
  ],
  controllers: [SessionsController],
  providers: [SessionsService],
})
export class SessionsModule {}
