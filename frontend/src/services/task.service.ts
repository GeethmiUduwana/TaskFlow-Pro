import { api } from './api.service';
import { API_ENDPOINTS } from '../constants/api.constants';
import { ApiResponse, PaginatedData } from '../types/api.types';
import {
  Task,
  TaskStats,
  TaskQueryParams,
  CreateTaskFormData,
  UpdateTaskFormData,
} from '../types/task.types';

export const taskService = {
  getTasks: async (params?: TaskQueryParams): Promise<PaginatedData<Task>> => {
    const queryParams = new URLSearchParams();

    if (params?.search) queryParams.append('search', params.search);
    if (params?.status && params.status.length > 0) {
      queryParams.append('status', params.status.join(','));
    }
    if (params?.priority && params.priority.length > 0) {
      queryParams.append('priority', params.priority.join(','));
    }
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const response = await api.get<ApiResponse<PaginatedData<Task>>>(
      `${API_ENDPOINTS.TASKS.BASE}?${queryParams.toString()}`
    );
    return response.data.data!;
  },

  getTaskById: async (id: string): Promise<Task> => {
    const response = await api.get<ApiResponse<Task>>(API_ENDPOINTS.TASKS.BY_ID(id));
    return response.data.data!;
  },

  getTaskStats: async (): Promise<TaskStats> => {
    const response = await api.get<ApiResponse<TaskStats>>(API_ENDPOINTS.TASKS.STATS);
    return response.data.data!;
  },

  createTask: async (data: CreateTaskFormData): Promise<Task> => {
    const response = await api.post<ApiResponse<Task>>(API_ENDPOINTS.TASKS.BASE, data);
    return response.data.data!;
  },

  updateTask: async (id: string, data: UpdateTaskFormData): Promise<Task> => {
    const response = await api.put<ApiResponse<Task>>(API_ENDPOINTS.TASKS.BY_ID(id), data);
    return response.data.data!;
  },

  deleteTask: async (id: string): Promise<void> => {
    await api.delete(API_ENDPOINTS.TASKS.BY_ID(id));
  },
};
