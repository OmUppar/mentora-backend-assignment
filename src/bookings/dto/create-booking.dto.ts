import { IsNumber } from 'class-validator';

export class CreateBookingDto {
  @IsNumber()
  studentId: number;

  @IsNumber()
  lessonId: number;
}
