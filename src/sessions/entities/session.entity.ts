import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Session {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  studentId: number;

  @Column()
  lessonId: number;

  @Column()
  notes: string;

  @Column({ nullable: true })
  summary: string;

  @Column()
  date: Date;
}
