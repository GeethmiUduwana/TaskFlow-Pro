export class AppError extends Error {
  public statusCode: number;
  public errors: string[];

  constructor(message: string, statusCode: number = 500, errors: string[] = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors.length > 0 ? errors : [message];
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export class BadRequestError extends AppError {
  constructor(message: string = 'Bad Request', errors: string[] = []) {
    super(message, 400, errors);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized', errors: string[] = []) {
    super(message, 401, errors);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource Not Found', errors: string[] = []) {
    super(message, 404, errors);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden Access', errors: string[] = []) {
    super(message, 403, errors);
  }
}
