import { CreateTaskInput, UpdateTaskInput, TaskQueryParams } from '../types';
export declare class TaskService {
    createTask(userId: string, input: CreateTaskInput): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.Status;
        userId: string;
    }>;
    getTasks(userId: string, params: TaskQueryParams): Promise<{
        tasks: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string | null;
            status: import(".prisma/client").$Enums.Status;
            userId: string;
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    getTaskById(userId: string, taskId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.Status;
        userId: string;
    }>;
    updateTask(userId: string, taskId: string, input: UpdateTaskInput): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.Status;
        userId: string;
    }>;
    deleteTask(userId: string, taskId: string): Promise<void>;
    toggleTaskStatus(userId: string, taskId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        status: import(".prisma/client").$Enums.Status;
        userId: string;
    }>;
}
//# sourceMappingURL=task.service.d.ts.map