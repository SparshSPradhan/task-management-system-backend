"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const task_service_1 = require("../services/task.service");
const taskService = new task_service_1.TaskService();
class TaskController {
    async createTask(req, res) {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Unauthorized' });
                return;
            }
            const task = await taskService.createTask(req.user.id, req.body);
            res.status(201).json(task);
        }
        catch (error) {
            res.status(500).json({ error: 'Failed to create task' });
        }
    }
    async getTasks(req, res) {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Unauthorized' });
                return;
            }
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const status = req.query.status;
            const search = req.query.search;
            const result = await taskService.getTasks(req.user.id, {
                page,
                limit,
                status,
                search
            });
            res.status(200).json(result);
        }
        catch (error) {
            res.status(500).json({ error: 'Failed to fetch tasks' });
        }
    }
    async getTaskById(req, res) {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Unauthorized' });
                return;
            }
            const taskId = req.params.id; //adding for type safety
            const task = await taskService.getTaskById(req.user.id, taskId);
            res.status(200).json(task);
        }
        catch (error) {
            if (error.message === 'Task not found') {
                res.status(404).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: 'Failed to fetch task' });
            }
        }
    }
    async updateTask(req, res) {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Unauthorized' });
                return;
            }
            const taskId = req.params.id; //adding for type safety
            const task = await taskService.updateTask(req.user.id, taskId, req.body);
            res.status(200).json(task);
        }
        catch (error) {
            if (error.message === 'Task not found') {
                res.status(404).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: 'Failed to update task' });
            }
        }
    }
    async deleteTask(req, res) {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Unauthorized' });
                return;
            }
            const taskId = req.params.id; //adding for type safety
            await taskService.deleteTask(req.user.id, taskId);
            res.status(200).json({ message: 'Task deleted successfully' });
        }
        catch (error) {
            if (error.message === 'Task not found') {
                res.status(404).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: 'Failed to delete task' });
            }
        }
    }
    async toggleTaskStatus(req, res) {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Unauthorized' });
                return;
            }
            const taskId = req.params.id; //adding for type safety
            const task = await taskService.toggleTaskStatus(req.user.id, taskId);
            res.status(200).json(task);
        }
        catch (error) {
            if (error.message === 'Task not found') {
                res.status(404).json({ error: error.message });
            }
            else {
                res.status(500).json({ error: 'Failed to toggle task status' });
            }
        }
    }
}
exports.TaskController = TaskController;
//# sourceMappingURL=task.controller.js.map