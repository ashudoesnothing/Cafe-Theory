import bcrypt from 'bcryptjs';
import { prisma } from '../utils/prisma';
import { NotFoundError, ValidationError } from '../utils/errors';

const customerSelect = {
  id: true,
  name: true,
  email: true,
  phone: true,
  avatar: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function getProfile(customerId: string) {
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
    select: customerSelect,
  });

  if (!customer) {
    throw new NotFoundError('Customer not found');
  }

  return customer;
}

export async function updateProfile(
  customerId: string,
  input: { name?: string; phone?: string }
) {
  const data: { name?: string; phone?: string | null } = {};
  if (input.name !== undefined) {
    data.name = input.name;
  }
  if (input.phone !== undefined) {
    data.phone = input.phone === '' ? null : input.phone;
  }

  return prisma.customer.update({
    where: { id: customerId },
    data,
    select: customerSelect,
  });
}

export async function changePassword(
  customerId: string,
  input: { currentPassword: string; newPassword: string }
): Promise<void> {
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
  });

  if (!customer) {
    throw new NotFoundError('Customer not found');
  }

  const isMatch = await bcrypt.compare(input.currentPassword, customer.passwordHash);
  if (!isMatch) {
    throw new ValidationError('Current password is incorrect', {
      currentPassword: ['Current password is incorrect'],
    });
  }

  const newHash = await bcrypt.hash(input.newPassword, 12);
  await prisma.customer.update({
    where: { id: customerId },
    data: { passwordHash: newHash },
  });
}
