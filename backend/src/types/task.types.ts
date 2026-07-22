import { Priority, Status } from '@prisma/client';

export { Priority, Status };

export interface TaskFilterOptions {
  search?: string;
  status?: Status[];
  priority?: Priority[];
  sortBy?: 'createdAt' | 'dueDate' | 'title' | 'priority' | 'status';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue: number;
}
