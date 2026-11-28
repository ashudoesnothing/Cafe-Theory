import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import * as orderService from '../services/orderService';

export async function createOrder(req: AuthenticatedRequest, res: Response): Promise<void> {
  const order = await orderService.createOrder(req.customer!.id, req.body);
  res.status(201).json({ success: true, data: order });
}

export async function getOrders(req: AuthenticatedRequest, res: Response): Promise<void> {
  const orders = await orderService.getCustomerOrders(req.customer!.id);
  res.json({ success: true, data: orders });
}

export async function getOrderById(req: AuthenticatedRequest, res: Response): Promise<void> {
  const order = await orderService.getOrderById(req.customer!.id, String(req.params.id));
  res.json({ success: true, data: order });
}

export async function reorder(req: AuthenticatedRequest, res: Response): Promise<void> {
  const result = await orderService.reorderToCart(req.customer!.id, String(req.params.id));
  res.json({ success: true, data: result });
}
