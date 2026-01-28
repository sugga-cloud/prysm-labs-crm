import { Request, Response } from 'express';
import { taskService } from '../services/task.service';

export class TaskController {
  async createTask(req: Request, res: Response) {
    try {
      const { title, description, assignedTo, customerId, status } = req.body;

      if (!title || !assignedTo || !customerId) {
        return res.status(400).json({
          success: false,
          message: 'Title, assignedTo, and customerId are required',
          error: 'Bad Request',
        });
      }

      if (status && !['PENDING', 'IN_PROGRESS', 'DONE'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Status must be PENDING, IN_PROGRESS, or DONE',
          error: 'Bad Request',
        });
      }

      const task = await taskService.createTask({
        title,
        description,
        assignedTo,
        customerId,
        status,
      });

      return res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task,
      });
    } catch (error: any) {
      if (error.message.includes('not found')) {
        return res.status(404).json({
          success: false,
          message: error.message,
          error: 'Not Found',
        });
      }

      return res.status(400).json({
        success: false,
        message: error.message,
        error: 'Bad Request',
      });
    }
  }

  async getTasks(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
          error: 'Unauthorized',
        });
      }

      const tasks = await taskService.getTasks(req.user.userId, req.user.role);

      return res.status(200).json({
        success: true,
        message: 'Tasks retrieved successfully',
        data: tasks,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
        error: 'Internal Server Error',
      });
    }
  }

  async updateTaskStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const taskId = parseInt(id);

      if (isNaN(taskId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid task ID',
          error: 'Bad Request',
        });
      }

      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'Status is required',
          error: 'Bad Request',
        });
      }

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
          error: 'Unauthorized',
        });
      }

      const task = await taskService.updateTaskStatus(taskId, req.user.userId, req.user.role, {
        status,
      });

      return res.status(200).json({
        success: true,
        message: 'Task status updated successfully',
        data: task,
      });
    } catch (error: any) {
      if (error.message === 'Task not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
          error: 'Not Found',
        });
      }

      if (error.message.includes('only update your own tasks')) {
        return res.status(403).json({
          success: false,
          message: error.message,
          error: 'Forbidden',
        });
      }

      return res.status(400).json({
        success: false,
        message: error.message,
        error: 'Bad Request',
      });
    }
  }
}

export const taskController = new TaskController();
