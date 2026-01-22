"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const task_controller_1 = require("../controllers/task.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const validation_middleware_1 = require("../middleware/validation.middleware");
const router = (0, express_1.Router)();
const taskController = new task_controller_1.TaskController();
// All routes require authentication
router.use(auth_middleware_1.authenticate);
router.post('/', validation_middleware_1.validateTaskCreation, (req, res) => taskController.createTask(req, res));
router.get('/', (req, res) => taskController.getTasks(req, res));
router.get('/:id', (req, res) => taskController.getTaskById(req, res));
router.patch('/:id', (req, res) => taskController.updateTask(req, res));
router.delete('/:id', (req, res) => taskController.deleteTask(req, res));
router.patch('/:id/toggle', (req, res) => taskController.toggleTaskStatus(req, res));
exports.default = router;
//# sourceMappingURL=task.routes.js.map