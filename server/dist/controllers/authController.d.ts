import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare function register(req: Request, res: Response): Promise<void>;
export declare function login(req: Request, res: Response): Promise<void>;
export declare function logout(_req: Request, res: Response): Promise<void>;
export declare function me(req: AuthenticatedRequest, res: Response): Promise<void>;
//# sourceMappingURL=authController.d.ts.map