import { IsNumber, IsString } from 'class-validator';

export class CreateSessionDto {
  @IsNumber()
  studentId: number;

  @IsNumber()
  lessonId: number;

  @IsString()
  notes: string;
}
