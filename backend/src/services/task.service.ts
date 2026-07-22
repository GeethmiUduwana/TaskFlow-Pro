import { Task } from '@prisma/client';
import { ITaskRepository, TaskRepository } from '../repositories/task.repository';
import { CreateTaskInput, UpdateTaskInput, TaskQueryInput } from '../validators/task.validator';
import { NotFoundError, ForbiddenError } from '../utils/errors.util';
import { TaskStats } from '../types/task.types';

export class TaskService {
  constructor(private taskRepository: ITaskRepository = new TaskRepository()) {}

  async createTask(userId: string, input: CreateTaskInput): Promise<Task> {
    return this.taskRepository.create({
      title: input.title,
      description: input.description,
      priority: input.priority,
      status: input.status,
      dueDate: new Date(input.dueDate),
      user: {
        connect: { id: userId },
      },
    });
  }

  async getTaskById(taskId: string, userId: string): Promise<Task> {
    const task = await this.taskRepository.findById(taskId);

    if (!task) {
      throw new NotFoundError(`Task with ID ${taskId} not found`);
    }

    if (task.userId !== userId) {
      throw new ForbiddenError('You are not authorized to view this task');
    }

    return task;
  }

  async getTasks(
    userId: string,
    query: TaskQueryInput
  ): Promise<{ items: Task[]; meta: { page: number; limit: number; total: number; totalPages: number } }> {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const { tasks, total } = await this.taskRepository.findAll(userId, {
      search: query.search,
      status: query.status,
      priority: query.priority,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
      page,
      limit,
    });

    const totalPages = Math.ceil(total / limit) || 1;

    return {
      items: tasks,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  async updateTask(taskId: string, userId: string, input: UpdateTaskInput): Promise<Task> {
    const task = await this.taskRepository.findById(taskId);

    if (!task) {
      throw new NotFoundError(`Task with ID ${taskId} not found`);
    }

    if (task.userId !== userId) {
      throw new ForbiddenError('You are not authorized to update this task');
    }

    const updateData: any = {};
    if (input.title !== undefined) updateData.title = input.title;
    if (input.description !== undefined) updateData.description = input.description;
    if (input.priority !== undefined) updateData.priority = input.priority;
    if (input.status !== undefined) updateData.status = input.status;
    if (input.dueDate !== undefined) updateData.dueDate = new Date(input.dueDate);

    return this.taskRepository.update(taskId, updateData);
  }

  async deleteTask(taskId: string, userId: string): Promise<Task> {
    const task = await this.taskRepository.findById(taskId);

    if (!task) {
      throw new NotFoundError(`Task with ID ${taskId} not found`);
    }

    if (task.userId !== userId) {
      throw new ForbiddenError('You are not authorized to delete this task');
    }

    return this.taskRepository.delete(taskId);
  }

  async getTaskStats(userId: string): Promise<TaskStats> {
    return this.taskRepository.getStats(userId);
  }
}
