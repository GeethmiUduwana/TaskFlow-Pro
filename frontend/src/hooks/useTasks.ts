import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { taskService } from '../services/task.service';
import {
  TaskQueryParams,
  CreateTaskFormData,
  UpdateTaskFormData,
} from '../types/task.types';
import { useToast } from './useToast';

export const TASK_KEYS = {
  all: ['tasks'] as const,
  lists: () => [...TASK_KEYS.all, 'list'] as const,
  list: (params: TaskQueryParams) => [...TASK_KEYS.lists(), params] as const,
  details: () => [...TASK_KEYS.all, 'detail'] as const,
  detail: (id: string) => [...TASK_KEYS.details(), id] as const,
  stats: () => [...TASK_KEYS.all, 'stats'] as const,
};

export const useTaskStats = () => {
  return useQuery({
    queryKey: TASK_KEYS.stats(),
    queryFn: () => taskService.getTaskStats(),
    staleTime: 1000 * 30, // 30 seconds
  });
};

export const useTasks = (params: TaskQueryParams) => {
  return useQuery({
    queryKey: TASK_KEYS.list(params),
    queryFn: () => taskService.getTasks(params),
    placeholderData: (previousData) => previousData,
  });
};

export const useTask = (id: string) => {
  return useQuery({
    queryKey: TASK_KEYS.detail(id),
    queryFn: () => taskService.getTaskById(id),
    enabled: !!id,
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: (data: CreateTaskFormData) => taskService.createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TASK_KEYS.all });
      showSuccess('Task created successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create task.';
      showError(message);
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskFormData }) =>
      taskService.updateTask(id, data),
    onSuccess: (_updatedTask, { id }) => {
      queryClient.invalidateQueries({ queryKey: TASK_KEYS.all });
      queryClient.invalidateQueries({ queryKey: TASK_KEYS.detail(id) });
      showSuccess('Task updated successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update task.';
      showError(message);
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: (id: string) => taskService.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TASK_KEYS.all });
      showSuccess('Task deleted successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete task.';
      showError(message);
    },
  });
};
