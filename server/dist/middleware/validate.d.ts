import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
export declare function validate<T>(schema: ZodSchema<T>): (req: Request, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=validate.d.ts.map