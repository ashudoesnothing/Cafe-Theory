import { prisma } from '../utils/prisma';
import { NotFoundError } from '../utils/errors';

export async function getActiveOffers() {
  return prisma.offer.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'asc' },
  });
}

export async function getOfferById(id: string) {
  const offer = await prisma.offer.findUnique({
    where: { id },
  });

  if (!offer) {
    throw new NotFoundError('Offer not found');
  }

  return offer;
}
