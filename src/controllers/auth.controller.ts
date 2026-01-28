import { Request, Response } from 'express';
import { authService } from '../services/auth.service';

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and password are required',
          error: 'Bad Request',
        });
      }

      if (role && !['ADMIN', 'EMPLOYEE'].includes(role)) {
        return res.status(400).json({
          success: false,
          message: 'Role must be ADMIN or EMPLOYEE',
          error: 'Bad Request',
        });
      }

      const user = await authService.register({ name, email, password, role });

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: user,
      });
    } catch (error: any) {
      const statusCode = error.message.includes('already') ? 409 : 400;
      return res.status(statusCode).json({
        success: false,
        message: error.message,
        error: statusCode === 409 ? 'Conflict' : 'Bad Request',
      });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required',
          error: 'Bad Request',
        });
      }

      const result = await authService.login(email, password);

      return res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result,
      });
    } catch (error: any) {
      return res.status(401).json({
        success: false,
        message: error.message,
        error: 'Unauthorized',
      });
    }
  }
}

export const authController = new AuthController();
