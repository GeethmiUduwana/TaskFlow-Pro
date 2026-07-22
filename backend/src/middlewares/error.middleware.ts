import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.util';
import { sendError } from '../utils/response.util';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error('[Error Handler Log]:', err);

  if (err instanceof AppError) {
    sendError(res, err.message, err.errors, err.statusCode);
    return;
  }

  // Handle Prisma errors
  if (err.name === 'PrismaClientKnownRequestError') {
    sendError(res, 'Database operational error', [(err as any).message || 'Prisma error'], 400);
    return;
  }

  // Generic 500 error fallback
  const message = process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.message;
  sendError(res, message, [err.message], 500);
};
