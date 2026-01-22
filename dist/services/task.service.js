"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const database_1 = __importDefault(require("../config/database"));
class TaskService {
    async createTask(userId, input) {
        const task = await database_1.default.task.create({
            data: {
                title: input.title,
                description: input.description || null,
                status: input.status || 'PENDING',
                userId
            }
        });
        return task;
    }
    async getTasks(userId, params) {
        const { page = 1, limit = 10, status, search } = params;
        const skip = (page - 1) * limit;
        const where = { userId };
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
            database_1.default.task.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            database_1.default.task.count({ where })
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
    async getTaskById(userId, taskId) {
        const task = await database_1.default.task.findFirst({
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
    async updateTask(userId, taskId, input) {
        // Verify task belongs to user
        await this.getTaskById(userId, taskId);
        const task = await database_1.default.task.update({
            where: { id: taskId },
            data: {
                ...(input.title && { title: input.title }),
                ...(input.description !== undefined && { description: input.description }),
                ...(input.status && { status: input.status })
            }
        });
        return task;
    }
    async deleteTask(userId, taskId) {
        // Verify task belongs to user
        await this.getTaskById(userId, taskId);
        await database_1.default.task.delete({
            where: { id: taskId }
        });
    }
    async toggleTaskStatus(userId, taskId) {
        const task = await this.getTaskById(userId, taskId);
        const newStatus = task.status === 'PENDING' ? 'COMPLETED' : 'PENDING';
        const updatedTask = await database_1.default.task.update({
            where: { id: taskId },
            data: { status: newStatus }
        });
        return updatedTask;
    }
}
exports.TaskService = TaskService;
//# sourceMappingURL=task.service.js.map