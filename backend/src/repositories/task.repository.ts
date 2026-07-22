import { Task, Priority, Status, Prisma } from '@prisma/client';
import { prisma } from '../database/prisma';
import { TaskFilterOptions, TaskStats } from '../types/task.types';

export interface ITaskRepository {
  create(data: Prisma.TaskCreateInput): Promise<Task>;
  findById(id: string): Promise<Task | null>;
  findUserTaskById(id: string, userId: string): Promise<Task | null>;
  findAll(userId: string, options: TaskFilterOptions): Promise<{ tasks: Task[]; total: number }>;
  update(id: string, data: Prisma.TaskUpdateInput): Promise<Task>;
  delete(id: string): Promise<Task>;
  getStats(userId: string): Promise<TaskStats>;
}

export class TaskRepository implements ITaskRepository {
  async create(data: Prisma.TaskCreateInput): Promise<Task> {
    return prisma.task.create({ data });
  }

  async findById(id: string): Promise<Task | null> {
    return prisma.task.findUnique({ where: { id } });
  }

  async findUserTaskById(id: string, userId: string): Promise<Task | null> {
    return prisma.task.findFirst({
      where: {
        id,
        userId,
      },
    });
  }

  async findAll(
    userId: string,
    options: TaskFilterOptions
  ): Promise<{ tasks: Task[]; total: number }> {
    const {
      search,
      status,
      priority,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = options;

    const where: Prisma.TaskWhereInput = {
      userId,
    };

    if (search && search.trim() !== '') {
      where.title = {
        contains: search.trim(),
      };
    }

    if (status && status.length > 0) {
      where.status = {
        in: status,
      };
    }

    if (priority && priority.length > 0) {
      where.priority = {
        in: priority,
      };
    }

    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        orderBy: {
          [sortBy]: sortOrder,
        },
        skip,
        take: limit,
      }),
      prisma.task.count({ where }),
    ]);

    return { tasks, total };
  }

  async update(id: string, data: Prisma.TaskUpdateInput): Promise<Task> {
    return prisma.task.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Task> {
    return prisma.task.delete({
      where: { id },
    });
  }

  async getStats(userId: string): Promise<TaskStats> {
    const now = new Date();

    const [total, pending, inProgress, completed, overdue] = await Promise.all([
      prisma.task.count({ where: { userId } }),
      prisma.task.count({ where: { userId, status: Status.PENDING } }),
      prisma.task.count({ where: { userId, status: Status.IN_PROGRESS } }),
      prisma.task.count({ where: { userId, status: Status.COMPLETED } }),
      prisma.task.count({
        where: {
          userId,
          status: { not: Status.COMPLETED },
          dueDate: { lt: now },
        },
      }),
    ]);

    return {
      total,
      pending,
      inProgress,
      completed,
      overdue,
    };
  }
}
