import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ) {}

  async createStudent(data: any, parentId: number) {
    const student = this.studentRepo.create({
      ...data,
      parentId,
    });

    return this.studentRepo.save(student);
  }

  async getStudents(parentId: number) {
    return this.studentRepo.find({
      where: { parentId },
    });
  }
}
