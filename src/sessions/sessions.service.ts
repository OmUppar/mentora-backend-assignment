import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Session } from './entities/session.entity';
import { LlmService } from 'src/llm/llm.service';

@Injectable()
export class SessionsService {
  constructor(
    @InjectRepository(Session)
    private sessionRepo: Repository<Session>,
    private llmService: LlmService,
  ) {}

  async createSession(data: any) {
    const session = this.sessionRepo.create({
      ...data,
      date: new Date(),
    });

    return this.sessionRepo.save(session);
  }

  async summarizeSession(id: number) {
    const session = await this.sessionRepo.findOneByOrFail({ id });

    const summary = await this.llmService.summarize(session.notes);

    session.summary = summary ?? '';

    return this.sessionRepo.save(session);
  }
}
