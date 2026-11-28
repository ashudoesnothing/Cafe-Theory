import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { UnauthorizedError, ForbiddenError } from '../utils/errors';

export interface AuthCustomerPayload {
  id: string;
  email: string;
  role?: string;
}

export interface AuthenticatedRequest extends Request {
  customer?: AuthCustomerPayload;
}

export function authenticate(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  const token = req.cookies?.[config.cookieName] as string | undefined;

  if (!token) {
    throw new UnauthorizedError('Please sign in to continue');
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as AuthCustomerPayload;
    req.customer = { id: decoded.id, email: decoded.email, role: decoded.role };
    next();
  } catch {
    throw new UnauthorizedError('Session expired or invalid. Please sign in again');
  }
}

export function authenticateAdmin(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  const token = req.cookies?.[config.adminCookieName] as string | undefined;

  if (!token) {
    throw new UnauthorizedError('Admin authentication required');
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as AuthCustomerPayload;
    if (decoded.role !== 'admin') {
      throw new ForbiddenError('Admin privileges required');
    }
    req.customer = { id: decoded.id, email: decoded.email, role: decoded.role };
    next();
  } catch (err) {
    if (err instanceof ForbiddenError) throw err;
    throw new UnauthorizedError('Admin session expired or invalid');
  }
}
