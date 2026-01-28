import { PrismaClient } from '@prisma/client';
import { CreateCustomerDTO, UpdateCustomerDTO } from '../types';

const prisma = new PrismaClient();

export class CustomerService {
  async createCustomer(data: CreateCustomerDTO) {
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      throw new Error('Invalid email format');
    }

    if (!data.name || !data.phone) {
      throw new Error('Name and phone are required');
    }

    // Check for duplicate email
    const existingEmailCustomer = await prisma.customer.findUnique({
      where: { email: data.email },
    });

    if (existingEmailCustomer) {
      throw new Error('Customer with this email already exists');
    }

    // Check for duplicate phone
    const existingPhoneCustomer = await prisma.customer.findUnique({
      where: { phone: data.phone },
    });

    if (existingPhoneCustomer) {
      throw new Error('Customer with this phone already exists');
    }

    return await prisma.customer.create({
      data,
    });
  }

  async getCustomers(page: number = 1, limit: number = 10, search?: string) {
    const skip = (page - 1) * limit;

    const whereClause = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' as const } },
            { email: { contains: search, mode: 'insensitive' as const } },
            { company: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.customer.count({ where: whereClause }),
    ]);

    return {
      page,
      limit,
      totalRecords: total,
      totalPages: Math.ceil(total / limit),
      data: customers,
    };
  }

  async getCustomerById(id: number) {
    const customer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new Error('Customer not found');
    }

    return customer;
  }

  async updateCustomer(id: number, data: UpdateCustomerDTO) {
    // Verify customer exists first
    const existingCustomer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!existingCustomer) {
      throw new Error('Customer not found');
    }

    // Check for duplicate email if email is being updated
    if (data.email && data.email !== existingCustomer.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        throw new Error('Invalid email format');
      }

      const existingEmailCustomer = await prisma.customer.findUnique({
        where: { email: data.email },
      });

      if (existingEmailCustomer) {
        throw new Error('Customer with this email already exists');
      }
    }

    // Check for duplicate phone if phone is being updated
    if (data.phone && data.phone !== existingCustomer.phone) {
      const existingPhoneCustomer = await prisma.customer.findUnique({
        where: { phone: data.phone },
      });

      if (existingPhoneCustomer) {
        throw new Error('Customer with this phone already exists');
      }
    }

    return await prisma.customer.update({
      where: { id },
      data,
    });
  }

  async deleteCustomer(id: number) {
    const customer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new Error('Customer not found');
    }

    // Also delete associated tasks
    await prisma.task.deleteMany({
      where: { customerId: id },
    });

    return await prisma.customer.delete({
      where: { id },
    });
  }
}

export const customerService = new CustomerService();
