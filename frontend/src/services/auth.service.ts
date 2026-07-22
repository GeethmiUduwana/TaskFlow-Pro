import { api } from './api.service';
import { API_ENDPOINTS } from '../constants/api.constants';
import { ApiResponse } from '../types/api.types';
import { User, LoginResponse } from '../types/auth.types';

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await api.post<ApiResponse<LoginResponse>>(API_ENDPOINTS.AUTH.LOGIN, {
      email,
      password,
    });
    return response.data.data!;
  },

  logout: async (): Promise<void> => {
    try {
      await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (e) {
      // Ignore network/auth errors during logout call
    }
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get<ApiResponse<User>>(API_ENDPOINTS.AUTH.ME);
    return response.data.data!;
  },
};
