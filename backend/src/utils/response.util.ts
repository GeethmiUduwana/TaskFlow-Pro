import { Response } from 'express';
import { ApiResponse } from '../types/api.types';

export const sendSuccess = <T>(
  res: Response,
  message: string,
  data?: T,
  statusCode: number = 200
): Response => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data: data ?? ({} as T),
  };
  return res.status(statusCode).json(response);
};

export const sendError = (
  res: Response,
  message: string,
  errors: string[] = [],
  statusCode: number = 500
): Response => {
  const response: ApiResponse = {
    success: false,
    message,
    errors: errors.length > 0 ? errors : [message],
  };
  return res.status(statusCode).json(response);
};
