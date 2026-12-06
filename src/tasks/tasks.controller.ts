import { Controller } from '@nestjs/common';
import {
    Get,
    Post,
    Param,
    Body
} from '@nestjs/common'

import { TasksService } from './tasks.service.js'
import { taskDto } from './task.dto.js';


@Controller('tasks')
export class TasksController {

    constructor(private taskService: TasksService) {
        
    }


    @Get('')
    getAll() {
        return this.taskService.findAll()
    }


    @Get(':id')
    async getTask(@Param('id') id:number) {
       return await this.taskService.findOne(id)
    }


    @Post()
    async createTask(@Body() task: taskDto) {
      return await this.taskService.create(task)
    }


}
