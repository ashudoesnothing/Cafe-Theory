import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { config } from '../config';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors ? { errors: err.errors } : {}),
    });
    return;
  }

  if (config.nodeEnv === 'development') {
    console.error('Unhandled error:', err);
  }

  res.status(500).json({
    success: false,
    message:
      config.nodeEnv === 'development'
        ? err.message || 'Internal server error'
        : 'Something went wrong. Please try again later.',
  });
}
