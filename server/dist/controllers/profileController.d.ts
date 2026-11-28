import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare function getProfile(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function updateProfile(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function changePassword(req: AuthenticatedRequest, res: Response): Promise<void>;
//# sourceMappingURL=profileController.d.ts.map