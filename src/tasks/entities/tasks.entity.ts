import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'tasks' })
export class TaskEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  title: string;

  @Column({ length: 200 })
  description: string;

  @Column({ type: 'enum', enum: ['PENDING', 'DONE'], default: 'PENDING' })
  status: 'PENDING' | 'DONE';

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}