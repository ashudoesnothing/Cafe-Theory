import { Router, Response } from 'express';
import { authenticate, type AuthenticatedRequest } from '../middleware/auth';
import { prisma } from '../utils/prisma';
import { NotFoundError } from '../utils/errors';

const router = Router();

router.use(authenticate);

router.get('/', async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const rows = await prisma.favorite.findMany({
    where: { customerId: req.customer!.id },
    select: { productId: true },
  });
  res.json({ success: true, data: rows.map((r) => r.productId) });
});

router.post(
  '/:productId',
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const productId = String(req.params.productId);
    const customerId = req.customer!.id;

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new NotFoundError('Product not found');
    }

    const existing = await prisma.favorite.findUnique({
      where: { customerId_productId: { customerId, productId } },
    });

    let favorited = false;
    if (existing) {
      await prisma.favorite.delete({ where: { id: existing.id } });
    } else {
      await prisma.favorite.create({ data: { customerId, productId } });
      favorited = true;
    }

    const rows = await prisma.favorite.findMany({
      where: { customerId },
      select: { productId: true },
    });

    res.json({
      success: true,
      data: { favorited, productIds: rows.map((r) => r.productId) },
    });
  }
);

export default router;
