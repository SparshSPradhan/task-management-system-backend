import prisma from '../config/database';
import { CreateTaskInput, UpdateTaskInput, TaskQueryParams } from '../types';
import { Status } from '@prisma/client';

export class TaskService {
  async createTask(userId: string, input: CreateTaskInput) {
    const task = await prisma.task.create({
      data: {
        title: input.title,
        description: input.description || null,
        status: (input.status as Status) || 'PENDING',
        userId
      }
    });

    return task;
  }

  async getTasks(userId: string, params: TaskQueryParams) {
    const { page = 1, limit = 10, status, search } = params;
    const skip = (page - 1) * limit;

    const where: any = { userId };

    // Filter by status
    if (status) {
      where.status = status;
    }

    // Search by title
    if (search) {
      where.title = {
        contains: search,
        mode: 'insensitive'
      };
    }

    // Get tasks with pagination
    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.task.count({ where })
    ]);

    return {
      tasks,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  async getTaskById(userId: string, taskId: string) {
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId
      }
    });

    if (!task) {
      throw new Error('Task not found');
    }

    return task;
  }

  async updateTask(userId: string, taskId: string, input: UpdateTaskInput) {
    // Verify task belongs to user
    await this.getTaskById(userId, taskId);

    const task = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(input.title && { title: input.title }),
        ...(input.description !== undefined && { description: input.description }),
        ...(input.status && { status: input.status as Status })
      }
    });

    return task;
  }

  async deleteTask(userId: string, taskId: string) {
    // Verify task belongs to user
    await this.getTaskById(userId, taskId);

    await prisma.task.delete({
      where: { id: taskId }
    });
  }

  async toggleTaskStatus(userId: string, taskId: string) {
    const task = await this.getTaskById(userId, taskId);

    const newStatus = task.status === 'PENDING' ? 'COMPLETED' : 'PENDING';

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: { status: newStatus as Status }
    });

    return updatedTask;
  }
}