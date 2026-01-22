import { Response } from 'express';
import { AuthRequest } from '../types';
export declare class TaskController {
    createTask(req: AuthRequest, res: Response): Promise<void>;
    getTasks(req: AuthRequest, res: Response): Promise<void>;
    getTaskById(req: AuthRequest, res: Response): Promise<void>;
    updateTask(req: AuthRequest, res: Response): Promise<void>;
    deleteTask(req: AuthRequest, res: Response): Promise<void>;
    toggleTaskStatus(req: AuthRequest, res: Response): Promise<void>;
}
//# sourceMappingURL=task.controller.d.ts.map