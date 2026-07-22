export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  TASKS: {
    BASE: '/tasks',
    STATS: '/tasks/stats',
    BY_ID: (id: string) => `/tasks/${id}`,
  },
};
