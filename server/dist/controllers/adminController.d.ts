import { Request, Response } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth';
export declare function adminLogin(req: Request, res: Response): Promise<void>;
export declare function adminLogout(_req: Request, res: Response): Promise<void>;
export declare function adminMe(req: AuthenticatedRequest, res: Response): Promise<void>;
export declare function getDashboard(req: Request, res: Response): Promise<void>;
export declare function getOrders(_req: Request, res: Response): Promise<void>;
export declare function getOrderById(req: Request, res: Response): Promise<void>;
export declare function updateOrderStatus(req: Request, res: Response): Promise<void>;
export declare function getProducts(_req: Request, res: Response): Promise<void>;
export declare function updateProduct(req: Request, res: Response): Promise<void>;
export declare function createProduct(req: Request, res: Response): Promise<void>;
export declare function getAnalytics(_req: Request, res: Response): Promise<void>;
export declare function getIngredients(_req: Request, res: Response): Promise<void>;
export declare function createIngredient(req: Request, res: Response): Promise<void>;
export declare function updateIngredient(req: Request, res: Response): Promise<void>;
export declare function deleteIngredient(req: Request, res: Response): Promise<void>;
//# sourceMappingURL=adminController.d.ts.map