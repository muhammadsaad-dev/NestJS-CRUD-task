import { Injectable } from '@nestjs/common';
import { TasksRepository } from './tasks.repository';

@Injectable()
export class TasksService {
  constructor(private readonly tasksRepository: TasksRepository) {}

  findAll() {
    return this.tasksRepository.findAll();
  }

  findOne(id: string) {
    return this.tasksRepository.findOne(id);
  }

  create(task: string) {
    return this.tasksRepository.create(task);
  }

  update(id: string, updatedTask: string) {
    return this.tasksRepository.update(id, updatedTask);
  }

  delete(id: string) {
    return this.tasksRepository.delete(id);
  }
}
