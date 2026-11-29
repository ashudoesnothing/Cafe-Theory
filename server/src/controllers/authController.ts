import { Request, Response } from 'express';
import { authCookieBaseOptions, authCookieOptions, config } from '../config';
import { AuthenticatedRequest } from '../middleware/auth';
import * as authService from '../services/authService';

export async function register(req: Request, res: Response): Promise<void> {
  const { customer, token } = await authService.registerCustomer(req.body);
  res.cookie(config.cookieName, token, authCookieOptions);
  res.status(201).json({ success: true, data: customer });
}

export async function login(req: Request, res: Response): Promise<void> {
  const { customer, token } = await authService.loginCustomer(req.body);
  res.cookie(config.cookieName, token, authCookieOptions);
  res.json({ success: true, data: customer });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  res.clearCookie(config.cookieName, authCookieBaseOptions);
  res.json({ success: true, message: 'Logged out successfully' });
}

export async function me(req: AuthenticatedRequest, res: Response): Promise<void> {
  const customer = await authService.getCurrentCustomer(req.customer!.id);
  res.json({ success: true, data: customer });
}
