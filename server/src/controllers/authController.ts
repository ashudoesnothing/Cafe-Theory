import { Request, Response } from 'express';
import { config } from '../config';
import { AuthenticatedRequest } from '../middleware/auth';
import * as authService from '../services/authService';

const cookieOptions = {
  httpOnly: true,
  secure: config.nodeEnv === 'production',
  sameSite: 'lax' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
};

export async function register(req: Request, res: Response): Promise<void> {
  const { customer, token } = await authService.registerCustomer(req.body);
  res.cookie(config.cookieName, token, cookieOptions);
  res.status(201).json({ success: true, data: customer });
}

export async function login(req: Request, res: Response): Promise<void> {
  const { customer, token } = await authService.loginCustomer(req.body);
  res.cookie(config.cookieName, token, cookieOptions);
  res.json({ success: true, data: customer });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  res.clearCookie(config.cookieName, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'lax' as const,
    path: '/',
  });
  res.json({ success: true, message: 'Logged out successfully' });
}

export async function me(req: AuthenticatedRequest, res: Response): Promise<void> {
  const customer = await authService.getCurrentCustomer(req.customer!.id);
  res.json({ success: true, data: customer });
}
