import { z } from 'zod';
import { Priority, Status } from '@prisma/client';

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200, 'Title cannot exceed 200 characters'),
  description: z.string().trim().min(1, 'Description is required'),
  priority: z.nativeEnum(Priority, {
    errorMap: () => ({ message: 'Priority is required and must be LOW, MEDIUM, or HIGH' }),
  }),
  status: z.nativeEnum(Status, {
    errorMap: () => ({ message: 'Status is required and must be PENDING, IN_PROGRESS, or COMPLETED' }),
  }),
  dueDate: z
    .string()
    .min(1, 'Due date is required')
    .refine(
      (val: string) => {
        const date = new Date(val);
        if (isNaN(date.getTime())) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date >= today;
      },
      { message: 'Due date cannot be before today' }
    ),
});

export const updateTaskSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200, 'Title cannot exceed 200 characters').optional(),
  description: z.string().trim().min(1, 'Description is required').optional(),
  priority: z.nativeEnum(Priority).optional(),
  status: z.nativeEnum(Status).optional(),
  dueDate: z
    .string()
    .optional()
    .refine(
      (val?: string) => {
        if (!val) return true;
        const date = new Date(val);
        if (isNaN(date.getTime())) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date >= today;
      },
      { message: 'Due date cannot be before today' }
    ),
});

export const taskQuerySchema = z.object({
  search: z.string().optional(),
  status: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((val: string | string[] | undefined) => {
      if (!val) return undefined;
      if (Array.isArray(val)) return val as Status[];
      return val.split(',') as Status[];
    }),
  priority: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((val: string | string[] | undefined) => {
      if (!val) return undefined;
      if (Array.isArray(val)) return val as Priority[];
      return val.split(',') as Priority[];
    }),
  sortBy: z.enum(['createdAt', 'dueDate', 'title', 'priority', 'status']).optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
  page: z
    .string()
    .optional()
    .transform((val: string | undefined) => (val ? parseInt(val, 10) : 1)),
  limit: z
    .string()
    .optional()
    .transform((val: string | undefined) => (val ? parseInt(val, 10) : 10)),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type TaskQueryInput = z.infer<typeof taskQuerySchema>;
