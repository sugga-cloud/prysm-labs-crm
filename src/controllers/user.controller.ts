import { Request, Response } from 'express';
import { userService } from '../services/user.service';

export class UserController {
  async getAllUsers(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      if (page < 1 || limit < 1) {
        return res.status(400).json({
          success: false,
          message: 'Page and limit must be positive integers',
          error: 'Bad Request',
        });
      }

      const result = await userService.getAllUsers(page, limit);

      return res.status(200).json({
        success: true,
        message: 'Users retrieved successfully',
        data: result,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
        error: 'Internal Server Error',
      });
    }
  }

  async getUserById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = parseInt(id);

      if (isNaN(userId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid user ID',
          error: 'Bad Request',
        });
      }

      const user = await userService.getUserById(userId);

      return res.status(200).json({
        success: true,
        message: 'User retrieved successfully',
        data: user,
      });
    } catch (error: any) {
      if (error.message === 'User not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
          error: 'Not Found',
        });
      }

      return res.status(500).json({
        success: false,
        message: error.message,
        error: 'Internal Server Error',
      });
    }
  }

  async updateUserRole(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const userId = parseInt(id);

      if (isNaN(userId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid user ID',
          error: 'Bad Request',
        });
      }

      if (!role) {
        return res.status(400).json({
          success: false,
          message: 'Role is required',
          error: 'Bad Request',
        });
      }

      const user = await userService.updateUserRole(userId, role);

      return res.status(200).json({
        success: true,
        message: 'User role updated successfully',
        data: user,
      });
    } catch (error: any) {
      if (error.message === 'User not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
          error: 'Not Found',
        });
      }

      if (error.message.includes('Role must be')) {
        return res.status(400).json({
          success: false,
          message: error.message,
          error: 'Bad Request',
        });
      }

      return res.status(500).json({
        success: false,
        message: error.message,
        error: 'Internal Server Error',
      });
    }
  }
}

export const userController = new UserController();
