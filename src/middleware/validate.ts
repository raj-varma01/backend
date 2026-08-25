import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { sendError } from '../utils/apiResponse';

type Target = 'body' | 'params' | 'query';

export function validate(schema: ZodSchema, target: Target = 'body') {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);
    if (!result.success) {
      sendError(res, 400, 'Validation failed', 'VALIDATION_ERROR', result.error.flatten());
      return;
    }
    (req as unknown as Record<Target, unknown>)[target] = result.data;
    next();
  };
}
