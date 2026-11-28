import { Request, Response } from 'express';
import { config } from '../config';
import type { AuthenticatedRequest } from '../middleware/auth';
import * as authService from '../services/authService';
import * as adminService from '../services/adminDashboardService';

const adminCookieOptions = {
  httpOnly: true,
  secure: config.nodeEnv === 'production',
  sameSite: 'lax' as const,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
};

export async function adminLogin(req: Request, res: Response): Promise<void> {
  const { admin, token } = await authService.loginAdmin(req.body);
  res.cookie(config.adminCookieName, token, adminCookieOptions);
  res.json({ success: true, data: admin });
}

export async function adminLogout(_req: Request, res: Response): Promise<void> {
  res.clearCookie(config.adminCookieName, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'lax' as const,
    path: '/',
  });
  res.json({ success: true, message: 'Admin logged out' });
}

export async function adminMe(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  const admin = await authService.getCurrentCustomer(req.customer!.id);
  res.json({ success: true, data: admin });
}
import type {
  DateRangePreset,
  TrendGranularity,
} from '../services/adminDashboardService';

const VALID_RANGES: DateRangePreset[] = [
  'today',
  'yesterday',
  '7d',
  '30d',
  'this_month',
  'last_month',
  'custom',
];

const VALID_GRANULARITIES: TrendGranularity[] = ['daily', 'weekly', 'monthly'];

export async function getDashboard(req: Request, res: Response): Promise<void> {
  const rawRange = String(req.query.range || '30d') as DateRangePreset;
  const rawGranularity = String(
    req.query.granularity || 'daily'
  ) as TrendGranularity;

  const range = VALID_RANGES.includes(rawRange) ? rawRange : '30d';
  const granularity = VALID_GRANULARITIES.includes(rawGranularity)
    ? rawGranularity
    : 'daily';

  const startDate =
    typeof req.query.startDate === 'string' ? req.query.startDate : undefined;
  const endDate =
    typeof req.query.endDate === 'string' ? req.query.endDate : undefined;

  const data = await adminService.getAdminDashboardData({
    range,
    granularity,
    startDate,
    endDate,
  });

  res.json({ success: true, data });
}

export async function getOrders(_req: Request, res: Response): Promise<void> {
  const orders = await adminService.getAdminOrders();
  res.json({ success: true, data: orders });
}

export async function getOrderById(req: Request, res: Response): Promise<void> {
  const order = await adminService.getAdminOrderById(String(req.params.id));
  res.json({ success: true, data: order });
}

export async function updateOrderStatus(req: Request, res: Response): Promise<void> {
  const order = await adminService.updateAdminOrderStatus(
    String(req.params.id),
    req.body
  );
  res.json({ success: true, data: order });
}

export async function getProducts(_req: Request, res: Response): Promise<void> {
  const data = await adminService.getAdminProducts();
  res.json({ success: true, data });
}

export async function updateProduct(req: Request, res: Response): Promise<void> {
  const product = await adminService.updateAdminProduct(
    String(req.params.id),
    req.body
  );
  res.json({ success: true, data: product });
}

export async function createProduct(req: Request, res: Response): Promise<void> {
  const product = await adminService.createAdminProduct(req.body);
  res.status(201).json({ success: true, data: product });
}

export async function getAnalytics(_req: Request, res: Response): Promise<void> {
  const data = await adminService.getAdminAnalytics();
  res.json({ success: true, data });
}

export async function getIngredients(_req: Request, res: Response): Promise<void> {
  const items = await adminService.getAdminIngredients();
  res.json({ success: true, data: items });
}

export async function createIngredient(req: Request, res: Response): Promise<void> {
  const item = await adminService.createAdminIngredient(req.body);
  res.status(201).json({ success: true, data: item });
}

export async function updateIngredient(req: Request, res: Response): Promise<void> {
  const item = await adminService.updateAdminIngredient(
    String(req.params.id),
    req.body
  );
  res.json({ success: true, data: item });
}

export async function deleteIngredient(req: Request, res: Response): Promise<void> {
  await adminService.deleteAdminIngredient(String(req.params.id));
  res.json({ success: true, message: 'Ingredient removed' });
}
