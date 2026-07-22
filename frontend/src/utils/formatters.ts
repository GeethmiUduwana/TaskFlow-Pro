import { format, isBefore, startOfDay } from 'date-fns';
import { TaskPriority, TaskStatus } from '../types/task.types';

export const formatDate = (dateString: string | Date, formatStr: string = 'MMM dd, yyyy'): string => {
  if (!dateString) return '-';
  try {
    return format(new Date(dateString), formatStr);
  } catch (error) {
    return String(dateString);
  }
};

export const isOverdue = (dueDateStr: string, status: TaskStatus): boolean => {
  if (status === 'COMPLETED') return false;
  const dueDate = startOfDay(new Date(dueDateStr));
  const today = startOfDay(new Date());
  return isBefore(dueDate, today);
};

export const getPriorityBadgeStyle = (priority: TaskPriority) => {
  switch (priority) {
    case 'LOW':
      return {
        bg: 'bg-emerald-50 dark:bg-emerald-950/40',
        text: 'text-emerald-700 dark:text-emerald-400',
        border: 'border-emerald-200 dark:border-emerald-800',
        dot: 'bg-emerald-500',
      };
    case 'MEDIUM':
      return {
        bg: 'bg-amber-50 dark:bg-amber-950/40',
        text: 'text-amber-700 dark:text-amber-400',
        border: 'border-amber-200 dark:border-amber-800',
        dot: 'bg-amber-500',
      };
    case 'HIGH':
      return {
        bg: 'bg-rose-50 dark:bg-rose-950/40',
        text: 'text-rose-700 dark:text-rose-400',
        border: 'border-rose-200 dark:border-rose-800',
        dot: 'bg-rose-500',
      };
    default:
      return {
        bg: 'bg-slate-50 dark:bg-slate-800',
        text: 'text-slate-700 dark:text-slate-300',
        border: 'border-slate-200 dark:border-slate-700',
        dot: 'bg-slate-500',
      };
  }
};

export const getStatusBadgeStyle = (status: TaskStatus) => {
  switch (status) {
    case 'PENDING':
      return {
        bg: 'bg-slate-100 dark:bg-slate-800',
        text: 'text-slate-700 dark:text-slate-300',
        label: 'Pending',
      };
    case 'IN_PROGRESS':
      return {
        bg: 'bg-blue-50 dark:bg-blue-950/40',
        text: 'text-blue-700 dark:text-blue-400',
        label: 'In Progress',
      };
    case 'COMPLETED':
      return {
        bg: 'bg-emerald-50 dark:bg-emerald-950/40',
        text: 'text-emerald-700 dark:text-emerald-400',
        label: 'Completed',
      };
    default:
      return {
        bg: 'bg-slate-100 dark:bg-slate-800',
        text: 'text-slate-700 dark:text-slate-300',
        label: status,
      };
  }
};
