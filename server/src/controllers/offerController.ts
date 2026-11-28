import { Request, Response } from 'express';
import * as offerService from '../services/offerService';

export async function getOffers(_req: Request, res: Response): Promise<void> {
  const offers = await offerService.getActiveOffers();
  res.json({ success: true, data: offers });
}

export async function getOfferById(req: Request, res: Response): Promise<void> {
  const offer = await offerService.getOfferById(String(req.params.id));
  res.json({ success: true, data: offer });
}
