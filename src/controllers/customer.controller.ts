import { Request, Response } from 'express';
import { customerService } from '../services/customer.service';

export class CustomerController {
  async createCustomer(req: Request, res: Response) {
    try {
      const { name, email, phone, company } = req.body;

      if (!name || !email || !phone) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and phone are required',
          error: 'Bad Request',
        });
      }

      const customer = await customerService.createCustomer({
        name,
        email,
        phone,
        company,
      });

      return res.status(201).json({
        success: true,
        message: 'Customer created successfully',
        data: customer,
      });
    } catch (error: any) {
      const statusCode = error.message.includes('already exists') ? 409 : 400;
      return res.status(statusCode).json({
        success: false,
        message: error.message,
        error: statusCode === 409 ? 'Conflict' : 'Bad Request',
      });
    }
  }

  async getCustomers(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const search = req.query.search as string | undefined;

      if (page < 1 || limit < 1) {
        return res.status(400).json({
          success: false,
          message: 'Page and limit must be positive integers',
          error: 'Bad Request',
        });
      }

      const result = await customerService.getCustomers(page, limit, search);

      return res.status(200).json({
        success: true,
        message: 'Customers retrieved successfully',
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

  async getCustomerById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const customerId = parseInt(id);

      if (isNaN(customerId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid customer ID',
          error: 'Bad Request',
        });
      }

      const customer = await customerService.getCustomerById(customerId);

      return res.status(200).json({
        success: true,
        message: 'Customer retrieved successfully',
        data: customer,
      });
    } catch (error: any) {
      if (error.message === 'Customer not found') {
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

  async updateCustomer(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const customerId = parseInt(id);

      if (isNaN(customerId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid customer ID',
          error: 'Bad Request',
        });
      }

      const updateData = req.body;

      // Allow updating name, email, phone, company
      const allowedFields = ['name', 'email', 'phone', 'company'];
      const filteredData = Object.keys(updateData)
        .filter((key) => allowedFields.includes(key))
        .reduce((obj, key) => {
          obj[key] = updateData[key];
          return obj;
        }, {} as any);

      if (Object.keys(filteredData).length === 0) {
        return res.status(400).json({
          success: false,
          message: 'No valid fields to update',
          error: 'Bad Request',
        });
      }

      const customer = await customerService.updateCustomer(customerId, filteredData);

      return res.status(200).json({
        success: true,
        message: 'Customer updated successfully',
        data: customer,
      });
    } catch (error: any) {
      if (error.message === 'Customer not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
          error: 'Not Found',
        });
      }

      if (error.message.includes('already exists')) {
        return res.status(409).json({
          success: false,
          message: error.message,
          error: 'Conflict',
        });
      }

      return res.status(400).json({
        success: false,
        message: error.message,
        error: 'Bad Request',
      });
    }
  }

  async deleteCustomer(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const customerId = parseInt(id);

      if (isNaN(customerId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid customer ID',
          error: 'Bad Request',
        });
      }

      const customer = await customerService.deleteCustomer(customerId);

      return res.status(200).json({
        success: true,
        message: 'Customer deleted successfully',
        data: customer,
      });
    } catch (error: any) {
      if (error.message === 'Customer not found') {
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
}

export const customerController = new CustomerController();
