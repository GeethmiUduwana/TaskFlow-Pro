import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';
import { validate } from '../middlewares/validate.middleware';
import { authMiddleware } from '../middlewares/auth.middleware';
import { createTaskSchema, updateTaskSchema, taskQuerySchema } from '../validators/task.validator';

const router = Router();
const taskController = new TaskController();

// Require auth for all task routes
router.use(authMiddleware);

router.get('/stats', taskController.getStats);
router.get('/', validate(taskQuerySchema, 'query'), taskController.getTasks);
router.post('/', validate(createTaskSchema, 'body'), taskController.createTask);
router.get('/:id', taskController.getTaskById);
router.put('/:id', validate(updateTaskSchema, 'body'), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export default router;
