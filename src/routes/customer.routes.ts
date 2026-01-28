import { Router } from 'express';
import { customerController } from '../controllers/customer.controller';
import { authMiddleware, roleMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

/**
 * @swagger
 * /customers:
 *   post:
 *     summary: Create a new customer (ADMIN only)
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               company:
 *                 type: string
 *             required: [name, email, phone]
 *     responses:
 *       201:
 *         description: Customer created successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       409:
 *         description: Email or phone already exists
 */
router.post('/', roleMiddleware(['ADMIN']), (req, res) =>
  customerController.createCustomer(req, res)
);

/**
 * @swagger
 * /customers:
 *   get:
 *     summary: Get all customers with pagination (ADMIN and EMPLOYEE)
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Customers retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get('/', (req, res) => customerController.getCustomers(req, res));

/**
 * @swagger
 * /customers/{id}:
 *   get:
 *     summary: Get customer by ID (ADMIN and EMPLOYEE)
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Customer not found
 */
router.get('/:id', (req, res) => customerController.getCustomerById(req, res));

/**
 * @swagger
 * /customers/{id}:
 *   patch:
 *     summary: Update customer (ADMIN only)
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               company:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer updated successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Customer not found
 *       409:
 *         description: Email or phone already exists
 */
router.patch('/:id', roleMiddleware(['ADMIN']), (req, res) =>
  customerController.updateCustomer(req, res)
);

/**
 * @swagger
 * /customers/{id}:
 *   delete:
 *     summary: Delete customer (ADMIN only)
 *     tags: [Customers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Customer deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Customer not found
 */
router.delete('/:id', roleMiddleware(['ADMIN']), (req, res) =>
  customerController.deleteCustomer(req, res)
);

export default router;
