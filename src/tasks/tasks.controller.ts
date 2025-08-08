import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dtos/create-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getTasks() {
    return this.tasksService.findAll();
  }

  @Get('/:id')
  getTask(@Param('id') id: string) {
    return this.tasksService.findOne(id);
  }

  @Post()
  createTask(@Body() body: CreateTaskDto) {
    return this.tasksService.create(body.task);
  }

  @Put('/:id')
  updateTask(@Param('id') id: string, @Body() body: CreateTaskDto) {
    return this.tasksService.update(id, body.task);
  }

  @Delete('/:id')
  deleteTask(@Param('id') id: string) {
    return this.tasksService.delete(id);
  }
}
