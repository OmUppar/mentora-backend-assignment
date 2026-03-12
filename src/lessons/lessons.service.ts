import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from './entities/lesson.entity';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson)
    private lessonRepo: Repository<Lesson>,
  ) {}

  async createLesson(data: any, mentorId: number) {
    const lesson = this.lessonRepo.create({
      ...data,
      mentorId,
    });

    return this.lessonRepo.save(lesson);
  }
}
