import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { sendError } from '../utils/apiResponse';
import { env } from '../config/env';

export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, 404, `Route not found: ${req.method} ${req.originalUrl}`, 'ROUTE_NOT_FOUND');
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    sendError(res, err.status, err.message, err.code, err.details);
    return;
  }

  if (err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'MongoServerError') {
    const mongoErr = err as { code?: number; keyValue?: Record<string, unknown> };
    if (mongoErr.code === 11000) {
      sendError(res, 409, 'A record with this unique value already exists', 'DUPLICATE_KEY', mongoErr.keyValue);
      return;
    }
  }

  if (err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'CastError') {
    sendError(res, 400, 'Invalid identifier supplied', 'CAST_ERROR');
    return;
  }

  console.error('[unhandled error]', err);

  const message = env.isProd ? 'Internal server error' : err instanceof Error ? err.message : 'Unknown error';
  sendError(res, 500, message, 'INTERNAL_ERROR');
}
