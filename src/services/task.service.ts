import { PrismaClient } from '@prisma/client';
import { CreateTaskDTO, UpdateTaskStatusDTO } from '../types';

const prisma = new PrismaClient();

export class TaskService {
  async createTask(data: CreateTaskDTO) {
    if (!data.title || !data.assignedTo || !data.customerId) {
      throw new Error('Title, assignedTo, and customerId are required');
    }

    // Verify assigned user exists and is an EMPLOYEE
    const assignedUser = await prisma.user.findUnique({
      where: { id: data.assignedTo },
    });

    if (!assignedUser) {
      throw new Error('Assigned user not found');
    }

    if (assignedUser.role !== 'EMPLOYEE') {
      throw new Error('Task can only be assigned to EMPLOYEE role');
    }

    // Verify customer exists
    const customer = await prisma.customer.findUnique({
      where: { id: data.customerId },
    });

    if (!customer) {
      throw new Error('Customer not found');
    }

    return await prisma.task.create({
      data: {
        title: data.title,
        description: data.description,
        status: data.status || 'PENDING',
        assignedToId: data.assignedTo,
        customerId: data.customerId,
      },
      include: {
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });
  }

  async getTasks(userId: number, role: string) {
    let whereClause: any = {};

    // If EMPLOYEE, only show their assigned tasks
    if (role === 'EMPLOYEE') {
      whereClause.assignedToId = userId;
    }

    const tasks = await prisma.task.findMany({
      where: whereClause,
      include: {
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return tasks;
  }

  async updateTaskStatus(taskId: number, userId: number, role: string, data: UpdateTaskStatusDTO) {
    const task = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    // Check permissions: EMPLOYEE can only update their own tasks
    if (role === 'EMPLOYEE' && task.assignedToId !== userId) {
      throw new Error('You can only update your own tasks');
    }

    if (!['PENDING', 'IN_PROGRESS', 'DONE'].includes(data.status)) {
      throw new Error('Invalid status. Must be PENDING, IN_PROGRESS, or DONE');
    }

    return await prisma.task.update({
      where: { id: taskId },
      data: { status: data.status },
      include: {
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });
  }
}

export const taskService = new TaskService();
