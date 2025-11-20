import { Injectable, NotFoundException } from '@nestjs/common';
import { Task, TaskPriority } from './tasks.model';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];
    private idCounter = 1;

    createTask(title: string, description: string, priority: TaskPriority): Task {
        const newTask = { id: this.idCounter++, title, description, priority };
        this.tasks.push(newTask);
        return newTask;
    }

    getAllTasks(): Task[] {
        return this.tasks;
    }

    getTaskById(id: number): Task {
        const task = this.tasks.find(task => task.id === id);
        if (!task) throw new NotFoundException(`Task with id: ${id} not found`);
        return task
    }

    updateTask(id: number, title?: string, description?: string, priority?: TaskPriority): Task {
        const task = this.getTaskById(id);
        task.title = title ?? task.title;
        task.description = description ?? task.description;
        task.priority = priority ?? task.priority;
        return task;
    }

    deleteTask(id: number): void {
        const index = this.tasks.findIndex(task => task.id === id);
        if (index === -1) throw new NotFoundException(`Task with id: ${id} not found`);
        this.tasks.splice(index, 1);
    }
};