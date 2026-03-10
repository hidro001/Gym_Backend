import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ApiError } from '../utils/ApiError';

type ValidationTarget = 'body' | 'query' | 'params';

export function validate(schema: ZodSchema, target?: ValidationTarget) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      if (target) {
        const data = req[target];
        const result = schema.parse({ [target]: data });
        req[target] = result[target];
      } else {
        const combined = { body: req.body, params: req.params ?? {}, query: req.query ?? {} };
        const result = schema.parse(combined) as Record<string, unknown>;
        if (result.body !== undefined) req.body = result.body as Request['body'];
        if (result.params !== undefined) req.params = result.params as Request['params'];
        if (result.query !== undefined) req.query = result.query as Request['query'];
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const message = error.errors.map((e) => e.message).join(', ');
        next(ApiError.badRequest(message));
      } else {
        next(error);
      }
    }
  };
}

export function validateMultiple(schemas: { schema: ZodSchema; target: ValidationTarget }[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      for (const { schema, target } of schemas) {
        const data = req[target];
        const result = schema.parse({ [target]: data });
        req[target] = result[target];
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const message = error.errors.map((e) => e.message).join(', ');
        next(ApiError.badRequest(message));
      } else {
        next(error);
      }
    }
  };
}
