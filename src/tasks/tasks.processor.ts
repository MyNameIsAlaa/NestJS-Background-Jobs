import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity.js';

@Processor('tasks')
export class TasksProcessor extends WorkerHost {
  constructor(
    @InjectRepository(Task) private readonly taskRepository: Repository<Task>,
  ) {
    super();
  }

  async process(job: Job): Promise<void> {
    console.log('Processing job:', job.id);
    console.log('Job data:', job.data);
    const taskId = job.data.taskId;

    const task = await this.taskRepository.findOneBy({
      id: taskId,
    });

    if (!task) {
      throw new Error(`Task ${taskId} not found`);
    }

    try {
      await this.taskRepository.update(
        {
          id: taskId,
        },
        {
          status: 'processing',
        },
      );

      await new Promise((resolve) => setTimeout(resolve, 3000));

      await this.taskRepository.update(
        {
          id: taskId,
        },
        {
          status: 'completed',
        },
      );
    } catch (error) {
      await this.taskRepository.update(
        {
          id: taskId,
        },
        {
          status: 'failed',
        },
      );
      throw error;
    }
  }
}
