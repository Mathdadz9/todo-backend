import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeleteResult } from 'typeorm';
import { TaskEntity } from './entities/tasks.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepository: Repository<TaskEntity>,
  ) {}

  async getAllTasks(): Promise<TaskEntity[]> {
    return this.taskRepository.find();
  }

  async getTaskById(id: string): Promise<TaskEntity | null> {
    return this.taskRepository.findOneBy({ id });
  }

  async createTask(title: string, description: string): Promise<TaskEntity> {
    const task = this.taskRepository.create({ title, description, status: 'PENDING' });
    return this.taskRepository.save(task);
  }

  async updateTask(
    id: string,
    title?: string,
    description?: string,
    status?: 'PENDING' | 'DONE'
  ): Promise<TaskEntity | null> {
    const task = await this.getTaskById(id);
    if (!task) return null;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    return this.taskRepository.save(task);
  }

  async deleteTask(id: string): Promise<boolean> {
    const result: DeleteResult = await this.taskRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}