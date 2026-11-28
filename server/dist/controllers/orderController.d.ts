import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
export declare function createOrder(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function getOrders(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function getOrderById(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function reorder(req: AuthenticatedRequest, res: Response): Promise<void>;
//# sourceMappingURL=orderController.d.ts.map