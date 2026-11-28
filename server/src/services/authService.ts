import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../utils/prisma';
import { config } from '../config';
import {
  UnauthorizedError,
  ValidationError,
  NotFoundError,
  ForbiddenError,
} from '../utils/errors';

export interface SafeCustomer {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
  avatar: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const customerSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  phone: true,
  avatar: true,
  createdAt: true,
  updatedAt: true,
} as const;

export function generateToken(customer: {
  id: string;
  email: string;
  role?: string;
}): string {
  return jwt.sign(
    { id: customer.id, email: customer.email, role: customer.role || 'customer' },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'] }
  );
}

export async function registerCustomer(input: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}): Promise<{ customer: SafeCustomer; token: string }> {
  const existing = await prisma.customer.findUnique({
    where: { email: input.email },
  });

  if (existing) {
    throw new ValidationError('An account with this email already exists', {
      email: ['Email is already registered'],
    });
  }

  const passwordHash = await bcrypt.hash(input.password, 12);

  const customer = await prisma.customer.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
      phone: input.phone || null,
    },
    select: customerSelect,
  });

  const token = generateToken(customer);
  return { customer, token };
}

export async function loginCustomer(input: {
  email: string;
  password: string;
}): Promise<{ customer: SafeCustomer; token: string }> {
  const record = await prisma.customer.findUnique({
    where: { email: input.email },
  });

  if (!record) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(input.password, record.passwordHash);
  if (!isMatch) {
    throw new UnauthorizedError('Invalid email or password');
  }

  const customer: SafeCustomer = {
    id: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    phone: record.phone,
    avatar: record.avatar,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };

  const token = generateToken(customer);
  return { customer, token };
}

export async function loginAdmin(input: {
  email: string;
  password: string;
}): Promise<{ admin: SafeCustomer; token: string }> {
  const record = await prisma.customer.findUnique({
    where: { email: input.email },
  });

  if (!record) {
    throw new UnauthorizedError('Invalid admin email or password');
  }

  const isMatch = await bcrypt.compare(input.password, record.passwordHash);
  if (!isMatch) {
    throw new UnauthorizedError('Invalid admin email or password');
  }

  if (record.role !== 'admin') {
    throw new ForbiddenError('This account does not have administrator access');
  }

  const admin: SafeCustomer = {
    id: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    phone: record.phone,
    avatar: record.avatar,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };

  const token = generateToken(admin);
  return { admin, token };
}

export async function getCurrentCustomer(customerId: string): Promise<SafeCustomer> {
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
    select: customerSelect,
  });

  if (!customer) {
    throw new NotFoundError('Customer account not found');
  }

  return customer;
}
