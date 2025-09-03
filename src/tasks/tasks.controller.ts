import { Controller, Get, Post, Body, Param, Put, Delete, NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create.task.dto';
import { UpdateTaskDto } from './dto/update.task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll() {
    return this.tasksService.getAllTasks();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const task = this.tasksService.getTaskById(id);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  @Post()
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.createTask(createTaskDto.title, createTaskDto.description);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    const updated = this.tasksService.updateTask(id, updateTaskDto.title, updateTaskDto.description, updateTaskDto.status);
    if (!updated) throw new NotFoundException('Task not found');
    return updated;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    const deleted = this.tasksService.deleteTask(id);
    if (!deleted) throw new NotFoundException('Task not found');
    return { deleted: true };
  }
}