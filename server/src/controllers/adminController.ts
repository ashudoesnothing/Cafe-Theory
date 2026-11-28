import { Request, Response } from 'express';
import * as adminService from '../services/adminDashboardService';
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
