import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare function getCart(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function addItem(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function updateItem(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function removeItem(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function clearCart(req: AuthenticatedRequest, res: Response): Promise<void>;
//# sourceMappingURL=cartController.d.ts.map