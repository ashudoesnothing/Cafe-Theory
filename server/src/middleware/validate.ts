import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { ValidationError } from '../utils/errors';

export function validate<T>(schema: ZodSchema<T>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const flattened = result.error.flatten().fieldErrors as Record<string, string[] | undefined>;
      const errors: Record<string, string[]> = {};
      for (const [key, messages] of Object.entries(flattened)) {
        if (Array.isArray(messages) && messages.length > 0) {
          errors[key] = messages;
        }
      }
      const firstError = Object.values(errors)[0]?.[0] || 'Invalid request data';
      throw new ValidationError(firstError, errors);
    }
    req.body = result.data;
    next();
  };
}
