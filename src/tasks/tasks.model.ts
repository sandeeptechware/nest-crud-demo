export enum TaskPriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
}

export interface Task {
    id: number;
    title: string;
    description: string;
    priority: TaskPriority;
}