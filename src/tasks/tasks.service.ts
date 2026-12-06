import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity.js';
import { taskDto } from './task.dto.js';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq'

@Injectable()
export class TasksService {

    constructor(
        @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
        @InjectQueue('tasks') private  readonly tasksQueue: Queue
    ) {
    }

    async create(task:taskDto) {
        const savedTask = this.taskRepository.create(task);
        const taskDb = await this.taskRepository.save(savedTask);
        await this.tasksQueue.add('process-task', {
            taskId: taskDb.id
        });
        return taskDb;
    }


   findAll() {
        return this.taskRepository.find()
   }
    
    async findOne(id:number) {
        return await this.taskRepository.findOneBy({
            id
        })
    }
}
