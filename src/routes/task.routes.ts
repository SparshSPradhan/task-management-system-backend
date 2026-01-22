import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateTaskCreation } from '../middleware/validation.middleware';

const router = Router();
const taskController = new TaskController();

// All routes require authentication
router.use(authenticate);

router.post('/', validateTaskCreation, (req, res) => taskController.createTask(req, res));
router.get('/', (req, res) => taskController.getTasks(req, res));
router.get('/:id', (req, res) => taskController.getTaskById(req, res));
router.patch('/:id', (req, res) => taskController.updateTask(req, res));
router.delete('/:id', (req, res) => taskController.deleteTask(req, res));
router.patch('/:id/toggle', (req, res) => taskController.toggleTaskStatus(req, res));

export default router;