import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TaskPriority } from './tasks.model';
import type { Task } from './tasks.model';

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Post()
    createTask(@Body() Body: { title: string, description: string, priority: TaskPriority }): Task {
        return this.tasksService.createTask(Body.title, Body.description, Body.priority);
    }

    @Get()
    getAllTasks(): Task[] {
        return this.tasksService.getAllTasks();
    }

    @Get(':id')
    getTask(@Param('id', ParseIntPipe) id: number): Task {
        return this.tasksService.getTaskById(id);
    }

    @Patch(':id')
    updateTask(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: { title?: string; description?: string; priority?: TaskPriority },
    ): Task {
        return this.tasksService.updateTask(id, body.title, body.description, body.priority);
    }

    @Delete(':id')
    deleteTask(@Param('id', ParseIntPipe) id: number) {
        this.tasksService.deleteTask(id);
        return { message: 'Task deleted successfully' };
    }
}
