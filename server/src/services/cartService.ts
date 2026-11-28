import { prisma } from '../utils/prisma';
import { NotFoundError, ValidationError, ForbiddenError } from '../utils/errors';

const TAX_RATE = 0.05;

export async function getCart(customerId: string) {
  const items = await prisma.cartItem.findMany({
    where: { customerId },
    include: {
      product: {
        include: {
          category: true,
        },
      },
    },
    orderBy: { createdAt: 'asc' },
  });

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const roundedSubtotal = Math.round(subtotal * 100) / 100;
  const tax = Math.round(roundedSubtotal * TAX_RATE * 100) / 100;
  const total = Math.round((roundedSubtotal + tax) * 100) / 100;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    subtotal: roundedSubtotal,
    tax,
    total,
    itemCount,
  };
}

export async function addCartItem(
  customerId: string,
  productId: string,
  quantity: number
) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
  });

  if (!product) {
    throw new NotFoundError('Product not found');
  }

  if (!product.isAvailable) {
    throw new ValidationError(`${product.name} is currently unavailable`);
  }

  const existing = await prisma.cartItem.findUnique({
    where: {
      customerId_productId: {
        customerId,
        productId,
      },
    },
  });

  if (existing) {
    await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: Math.min(existing.quantity + quantity, 50) },
    });
  } else {
    await prisma.cartItem.create({
      data: {
        customerId,
        productId,
        quantity,
      },
    });
  }

  return getCart(customerId);
}

export async function updateCartItem(
  customerId: string,
  itemId: string,
  quantity: number
) {
  const item = await prisma.cartItem.findUnique({
    where: { id: itemId },
    include: { product: true },
  });

  if (!item) {
    throw new NotFoundError('Cart item not found');
  }

  if (item.customerId !== customerId) {
    throw new ForbiddenError('You cannot modify this cart item');
  }

  if (!item.product.isAvailable) {
    throw new ValidationError(`${item.product.name} is currently unavailable`);
  }

  await prisma.cartItem.update({
    where: { id: itemId },
    data: { quantity },
  });

  return getCart(customerId);
}

export async function removeCartItem(customerId: string, itemId: string) {
  const item = await prisma.cartItem.findUnique({
    where: { id: itemId },
  });

  if (!item) {
    throw new NotFoundError('Cart item not found');
  }

  if (item.customerId !== customerId) {
    throw new ForbiddenError('You cannot remove this cart item');
  }

  await prisma.cartItem.delete({
    where: { id: itemId },
  });

  return getCart(customerId);
}

export async function clearCart(customerId: string): Promise<void> {
  await prisma.cartItem.deleteMany({
    where: { customerId },
  });
}
