import { Injectable } from '@nestjs/common';
import { readFile, writeFile } from 'fs/promises';

@Injectable()
export class TasksRepository {
  async findOne(id: string) {
    const data = await readFile('tasks.json', 'utf8');
    const tasks = JSON.parse(data);

    return tasks[id];
  }

  async findAll() {
    const data = await readFile('./tasks.json', 'utf8');
    return JSON.parse(data);
  }

  async create(task: string) {
    const data = await readFile('tasks.json', 'utf8');
    const tasks = JSON.parse(data);
    let id: number;
    do {
      id = Math.floor(Math.random() * 999);
    } while (tasks[id]);

    tasks[id] = { task, id };

    await writeFile('tasks.json', JSON.stringify(tasks));
  }

  async update(id: string, updatedTask: string) {
    const data = await readFile('tasks.json', 'utf8');
    const tasks = JSON.parse(data);

    if (!tasks[id]) {
      throw new Error('Task not found');
    }

    tasks[id].task = updatedTask;

    await writeFile('tasks.json', JSON.stringify(tasks));
  }

  async delete(id: string) {
    const data = await readFile('tasks.json', 'utf8');
    const tasks = JSON.parse(data);

    if (!tasks[id]) {
      throw new Error('Task not found');
    }

    delete tasks[id];

    await writeFile('tasks.json', JSON.stringify(tasks));
  }
}
