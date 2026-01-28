import { PrismaClient } from '@prisma/client';
import { UserDTO } from '../types';

const prisma = new PrismaClient();

export class UserService {
  async getAllUsers(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take: limit,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count(),
    ]);

    return {
      page,
      limit,
      totalRecords: total,
      totalPages: Math.ceil(total / limit),
      data: users,
    };
  }

  async getUserById(id: number): Promise<UserDTO> {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user as UserDTO;
  }

  async updateUserRole(id: number, role: 'ADMIN' | 'EMPLOYEE'): Promise<UserDTO> {
    if (!['ADMIN', 'EMPLOYEE'].includes(role)) {
      throw new Error('Role must be ADMIN or EMPLOYEE');
    }

    const user = await prisma.user.update({
      where: { id },
      data: { role },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return user as UserDTO;
  }
}

export const userService = new UserService();
