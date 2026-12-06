import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { Task } from './task.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksController } from './tasks.controller.js';
import { BullModule } from '@nestjs/bullmq';
import { TasksProcessor } from './tasks.processor.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task]),
    BullModule.registerQueue({
      name: 'emails',
     })],
  providers: [TasksService, TasksProcessor],
  controllers: [TasksController]
})
export class TasksModule {}
