import { Request, Response, NextFunction } from 'express';
export interface AuthCustomerPayload {
    id: string;
    email: string;
    role?: string;
}
export interface AuthenticatedRequest extends Request {
    customer?: AuthCustomerPayload;
}
export declare function authenticate(req: AuthenticatedRequest, _res: Response, next: NextFunction): void;
export declare function authenticateAdmin(req: AuthenticatedRequest, _res: Response, next: NextFunction): void;
//# sourceMappingURL=auth.d.ts.map