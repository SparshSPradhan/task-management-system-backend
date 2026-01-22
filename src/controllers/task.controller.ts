import { Response } from 'express';
import { TaskService } from '../services/task.service';
import { AuthRequest } from '../types';

const taskService = new TaskService();

export class TaskController {
  async createTask(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const task = await taskService.createTask(req.user.id, req.body);
      res.status(201).json(task);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create task' });
    }
  }

  async getTasks(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const status = req.query.status as 'PENDING' | 'COMPLETED' | undefined;
      const search = req.query.search as string | undefined;

      const result = await taskService.getTasks(req.user.id, {
        page,
        limit,
        status,
        search
      });

      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch tasks' });
    }
  }

  async getTaskById(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const taskId = req.params.id as string;    //adding for type safety

      const task = await taskService.getTaskById(req.user.id, taskId);
      res.status(200).json(task);
    } catch (error: any) {
      if (error.message === 'Task not found') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Failed to fetch task' });
      }
    }
  }

  async updateTask(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const taskId = req.params.id as string; //adding for type safety

      const task = await taskService.updateTask(req.user.id, taskId, req.body);
      res.status(200).json(task);
    } catch (error: any) {
      if (error.message === 'Task not found') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Failed to update task' });
      }
    }
  }

  async deleteTask(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const taskId = req.params.id as string;  //adding for type safety

      await taskService.deleteTask(req.user.id, taskId);
      res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error: any) {
      if (error.message === 'Task not found') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Failed to delete task' });
      }
    }
  }

  async toggleTaskStatus(req: AuthRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const taskId = req.params.id as string;  //adding for type safety

      const task = await taskService.toggleTaskStatus(req.user.id, taskId);
      res.status(200).json(task);
    } catch (error: any) {
      if (error.message === 'Task not found') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Failed to toggle task status' });
      }
    }
  }
}