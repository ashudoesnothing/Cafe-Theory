import { prisma } from '../utils/prisma';
import { NotFoundError } from '../utils/errors';

export async function getAllProducts(params: {
  search?: string;
  category?: string;
  featured?: boolean;
}) {
  const where: {
    category?: { slug: string };
    isFeatured?: boolean;
    isAvailable?: boolean;
  } = {};

  if (params.category) {
    where.category = { slug: params.category };
  }

  if (params.featured) {
    where.isFeatured = true;
    where.isAvailable = true;
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      category: true,
    },
    orderBy: [{ isFeatured: 'desc' }, { name: 'asc' }],
  });

  if (params.search && params.search.trim().length > 0) {
    const q = params.search.trim().toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q)) ||
        p.category.name.toLowerCase().includes(q)
    );
  }

  return products;
}

export async function getFeaturedProducts() {
  const [products, topSales] = await Promise.all([
    prisma.product.findMany({
      where: {
        isFeatured: true,
        isAvailable: true,
      },
      include: {
        category: true,
      },
      orderBy: { name: 'asc' },
    }),
    prisma.orderItem.groupBy({
      by: ['productId'],
      where: {
        productId: { not: null },
        order: { status: { not: 'cancelled' } },
      },
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 2,
    }),
  ]);

  const bestSellerIds = new Set(
    topSales
      .filter((s) => s.productId && (s._sum.quantity ?? 0) > 0)
      .map((s) => s.productId as string)
  );

  return products.map((p) => ({
    ...p,
    isBestSeller: bestSellerIds.has(p.id),
  }));
}

export async function getProductById(id: string) {
  const product = await prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });

  if (!product) {
    throw new NotFoundError('Product not found');
  }

  return product;
}

export async function getAllCategories() {
  return prisma.category.findMany({
    orderBy: { sortOrder: 'asc' },
    include: {
      _count: {
        select: { products: true },
      },
    },
  });
}
