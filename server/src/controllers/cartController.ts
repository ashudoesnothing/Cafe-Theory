import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import * as cartService from '../services/cartService';

export async function getCart(req: AuthenticatedRequest, res: Response): Promise<void> {
  const cart = await cartService.getCart(req.customer!.id);
  res.json({ success: true, data: cart });
}

export async function addItem(req: AuthenticatedRequest, res: Response): Promise<void> {
  const { productId, quantity } = req.body as { productId: string; quantity: number };
  const cart = await cartService.addCartItem(req.customer!.id, productId, quantity);
  res.status(201).json({ success: true, data: cart });
}

export async function updateItem(req: AuthenticatedRequest, res: Response): Promise<void> {
  const { quantity } = req.body as { quantity: number };
  const cart = await cartService.updateCartItem(
    req.customer!.id,
    String(req.params.id),
    quantity
  );
  res.json({ success: true, data: cart });
}

export async function removeItem(req: AuthenticatedRequest, res: Response): Promise<void> {
  const cart = await cartService.removeCartItem(req.customer!.id, String(req.params.id));
  res.json({ success: true, data: cart });
}

export async function clearCart(req: AuthenticatedRequest, res: Response): Promise<void> {
  await cartService.clearCart(req.customer!.id);
  res.json({ success: true, message: 'Cart cleared' });
}
