import { Request, Response } from 'express';
import * as productService from '../services/productService';

export async function getProducts(req: Request, res: Response): Promise<void> {
  const search = typeof req.query.search === 'string' ? req.query.search : undefined;
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  const featured = req.query.featured === 'true' ? true : undefined;

  const products = await productService.getAllProducts({ search, category, featured });
  res.json({ success: true, data: products });
}

export async function getFeaturedProducts(_req: Request, res: Response): Promise<void> {
  const products = await productService.getFeaturedProducts();
  res.json({ success: true, data: products });
}

export async function getProductById(req: Request, res: Response): Promise<void> {
  const product = await productService.getProductById(String(req.params.id));
  res.json({ success: true, data: product });
}

export async function getCategories(_req: Request, res: Response): Promise<void> {
  const categories = await productService.getAllCategories();
  res.json({ success: true, data: categories });
}
