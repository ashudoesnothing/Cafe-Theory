import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import * as profileService from '../services/profileService';

export async function getProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
  const profile = await profileService.getProfile(req.customer!.id);
  res.json({ success: true, data: profile });
}

export async function updateProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
  const profile = await profileService.updateProfile(req.customer!.id, req.body);
  res.json({ success: true, data: profile });
}

export async function changePassword(req: AuthenticatedRequest, res: Response): Promise<void> {
  await profileService.changePassword(req.customer!.id, req.body);
  res.json({ success: true, message: 'Password updated successfully' });
}
