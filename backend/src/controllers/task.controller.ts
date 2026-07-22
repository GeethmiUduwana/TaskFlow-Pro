import { Response, NextFunction } from 'express';
import { TaskService } from '../services/task.service';
import { sendSuccess } from '../utils/response.util';
import { AuthRequest } from '../types/auth.types';

export class TaskController {
  constructor(private taskService: TaskService = new TaskService()) {}

  createTask = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user!.userId;
      const task = await this.taskService.createTask(userId, req.body);
      sendSuccess(res, 'Task created successfully', task, 201);
    } catch (error) {
      next(error);
    }
  };

  getTasks = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user!.userId;
      const result = await this.taskService.getTasks(userId, req.query as any);
      sendSuccess(res, 'Tasks retrieved successfully', result);
    } catch (error) {
      next(error);
    }
  };

  getTaskById = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user!.userId;
      const { id } = req.params;
      const task = await this.taskService.getTaskById(id, userId);
      sendSuccess(res, 'Task retrieved successfully', task);
    } catch (error) {
      next(error);
    }
  };

  updateTask = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user!.userId;
      const { id } = req.params;
      const updatedTask = await this.taskService.updateTask(id, userId, req.body);
      sendSuccess(res, 'Task updated successfully', updatedTask);
    } catch (error) {
      next(error);
    }
  };

  deleteTask = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user!.userId;
      const { id } = req.params;
      await this.taskService.deleteTask(id, userId);
      sendSuccess(res, 'Task deleted successfully', {});
    } catch (error) {
      next(error);
    }
  };

  getStats = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user!.userId;
      const stats = await this.taskService.getTaskStats(userId);
      sendSuccess(res, 'Task statistics retrieved successfully', stats);
    } catch (error) {
      next(error);
    }
  };
}
