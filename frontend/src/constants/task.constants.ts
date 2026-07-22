import { TaskPriority, TaskStatus } from '../types/task.types';

export const PRIORITY_OPTIONS: { label: string; value: TaskPriority; color: string }[] = [
  { label: 'Low', value: 'LOW', color: 'green' },
  { label: 'Medium', value: 'MEDIUM', color: 'yellow' },
  { label: 'High', value: 'HIGH', color: 'red' },
];

export const STATUS_OPTIONS: { label: string; value: TaskStatus; color: string }[] = [
  { label: 'Pending', value: 'PENDING', color: 'slate' },
  { label: 'In Progress', value: 'IN_PROGRESS', color: 'blue' },
  { label: 'Completed', value: 'COMPLETED', color: 'emerald' },
];

export const SORT_OPTIONS = [
  { label: 'Newest First', sortBy: 'createdAt', sortOrder: 'desc' },
  { label: 'Oldest First', sortBy: 'createdAt', sortOrder: 'asc' },
  { label: 'Due Date (Ascending)', sortBy: 'dueDate', sortOrder: 'asc' },
  { label: 'Due Date (Descending)', sortBy: 'dueDate', sortOrder: 'desc' },
];
