# Mini CRM Backend API

A professional REST API for a mini CRM system built with Node.js, Express, PostgreSQL, and Prisma ORM. The API provides secure authentication, role-based authorization, and complete CRUD operations for users, customers, and tasks management.

## Features

- ✅ **JWT-based Authentication** - Secure token-based authentication
- ✅ **Role-Based Access Control** - ADMIN and EMPLOYEE roles with specific permissions
- ✅ **User Management** - Admin panel to manage users and roles
- ✅ **Customer Management** - Complete CRUD operations with pagination and search
- ✅ **Task Management** - Task creation with role-specific permissions
- ✅ **API Documentation** - Interactive Swagger/OpenAPI documentation
- ✅ **Password Hashing** - Bcrypt for secure password storage
- ✅ **Input Validation** - DTO-based validation for all requests
- ✅ **Error Handling** - Comprehensive error handling with proper HTTP status codes
- ✅ **Database ORM** - Prisma for type-safe database operations

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** Bcrypt
- **API Documentation:** Swagger/OpenAPI + Swagger UI
- **Validation:** Manual validation

## Project Structure

```
src/
├── config/           # Configuration files (Swagger, etc.)
├── controllers/      # Request handlers
├── middleware/       # Express middleware (Auth, etc.)
├── routes/          # API route definitions
├── services/        # Business logic
├── types/           # TypeScript type definitions
└── index.ts         # Application entry point

prisma/
├── schema.prisma    # Database schema
└── migrations/      # Database migrations
```

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Step 1: Clone the Repository

```bash
git clone https://github.com/sugga-cloud/prysm-labs-crm
cd prysm-labs-crm
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Copy the `.env.example` file to `.env` and update the values:

```bash
cp .env.example .env
```

Then edit `.env` with your database credentials:

```env
PORT=3000
DATABASE_URL="postgresql://user:password@localhost:5432/mini_crm_db"
JWT_SECRET="your-secret-key-change-in-production"
JWT_EXPIRATION="24h"
NODE_ENV="development"
```

### Step 4: Set Up the Database

Make sure PostgreSQL is running, then create the database and run migrations:

```bash
# Create database (if not exists)
createdb mini_crm_db

# Run Prisma migrations
npm run prisma:migrate
```

When prompted, enter a name for the migration (e.g., "init"):

```
npm run prisma:migrate
? Enter a name for this migration › init
```

This will:
1. Create all tables (users, customers, tasks)
2. Set up relationships between tables
3. Generate Prisma Client

### Step 5: Start the Server

```bash
# Development mode (with hot reload)
npm run dev

# Production build
npm run build
npm start
```

The server will start on `http://localhost:3000`

### Step 6: Access API Documentation

Open Swagger UI in your browser:
```
http://localhost:3000/api-docs
```

## API Endpoints

### Authentication Endpoints

#### Register a New User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password_123",
  "role": "ADMIN"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "ADMIN",
    "createdAt": "2024-01-27T12:00:00Z"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure_password_123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "ADMIN"
    }
  }
}
```

### Users Endpoints (ADMIN Only)

#### Get All Users
```http
GET /users?page=1&limit=10
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": {
    "page": 1,
    "limit": 10,
    "totalRecords": 5,
    "totalPages": 1,
    "data": [
      {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com",
        "role": "ADMIN",
        "createdAt": "2024-01-27T12:00:00Z"
      }
    ]
  }
}
```

#### Get User by ID
```http
GET /users/1
Authorization: Bearer <token>
```

#### Update User Role
```http
PATCH /users/2
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "EMPLOYEE"
}
```

### Customers Endpoints

#### Create Customer (ADMIN Only)
```http
POST /customers
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Acme Corporation",
  "email": "info@acme.com",
  "phone": "+1-555-0123",
  "company": "Acme Corp"
}
```

#### Get All Customers
```http
GET /customers?page=1&limit=10&search=Acme
Authorization: Bearer <token>
```

#### Get Customer by ID
```http
GET /customers/1
Authorization: Bearer <token>
```

#### Update Customer (ADMIN Only)
```http
PATCH /customers/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "+1-555-9999"
}
```

#### Delete Customer (ADMIN Only)
```http
DELETE /customers/1
Authorization: Bearer <token>
```

### Tasks Endpoints

#### Create Task (ADMIN Only)
```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Follow up with client",
  "description": "Call to discuss project status",
  "assignedTo": 2,
  "customerId": 1,
  "status": "PENDING"
}
```

#### Get Tasks
```http
GET /tasks
Authorization: Bearer <token>
```

- **ADMIN**: Returns all tasks
- **EMPLOYEE**: Returns only tasks assigned to them

#### Update Task Status
```http
PATCH /tasks/1/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "IN_PROGRESS"
}
```

## Example Curl Commands

### 1. Register a New Admin User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "AdminPassword123",
    "role": "ADMIN"
  }'
```

### 2. Register an Employee
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Employee User",
    "email": "employee@example.com",
    "password": "EmployeePassword123",
    "role": "EMPLOYEE"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "AdminPassword123"
  }'
```

### 4. Create a Customer (ADMIN Only)
```bash
curl -X POST http://localhost:3000/customers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Tech Solutions Inc",
    "email": "contact@techsolutions.com",
    "phone": "+1-555-0100",
    "company": "Tech Solutions"
  }'
```

### 5. Get All Customers
```bash
curl -X GET "http://localhost:3000/customers?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 6. Create a Task (ADMIN Only)
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Schedule Meeting",
    "description": "Meet with client to discuss requirements",
    "assignedTo": 2,
    "customerId": 1,
    "status": "PENDING"
  }'
```

### 7. Get All Tasks
```bash
curl -X GET http://localhost:3000/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 8. Update Task Status (EMPLOYEE)
```bash
curl -X PATCH http://localhost:3000/tasks/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "status": "IN_PROGRESS"
  }'
```

## Database Schema

### User Table
```prisma
model User {
  id        Int     @id @default(autoincrement())
  name      String
  email     String  @unique
  password  String  (hashed with bcrypt)
  role      Role    @default(EMPLOYEE)  // ADMIN or EMPLOYEE
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  assignedTasks Task[]
}
```

### Customer Table
```prisma
model Customer {
  id        Int     @id @default(autoincrement())
  name      String
  email     String  @unique
  phone     String  @unique
  company   String? (optional)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  tasks Task[]
}
```

### Task Table
```prisma
model Task {
  id          Int     @id @default(autoincrement())
  title       String
  description String?
  status      TaskStatus @default(PENDING)  // PENDING, IN_PROGRESS, DONE
  assignedToId Int
  customerId  Int
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  assignedTo User @relation(fields: [assignedToId], references: [id])
  customer   Customer @relation(fields: [customerId], references: [id])
}
```

## Role-Based Access Control

### ADMIN Role Permissions:
- ✅ Register and login
- ✅ View all users
- ✅ Update user roles
- ✅ Create, read, update, and delete customers
- ✅ Create tasks
- ✅ View all tasks
- ✅ Update any task status

### EMPLOYEE Role Permissions:
- ✅ Register and login
- ✅ View customers (read-only)
- ✅ View only their assigned tasks
- ✅ Update status of their own tasks only

## Validation Rules

### User Registration:
- Name: Required, non-empty string
- Email: Required, valid email format, unique
- Password: Required, minimum 8 characters
- Role: Optional, default is EMPLOYEE (ADMIN or EMPLOYEE)

### Customer Creation:
- Name: Required, non-empty string
- Email: Required, valid email format, unique
- Phone: Required, unique
- Company: Optional string

### Task Creation:
- Title: Required, non-empty string
- Description: Optional
- AssignedTo: Required, must be an EMPLOYEE user ID
- CustomerId: Required, must be a valid customer ID
- Status: Optional, default is PENDING (PENDING, IN_PROGRESS, DONE)

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Error type (Bad Request, Unauthorized, Forbidden, Not Found, Conflict, etc.)"
}
```

### HTTP Status Codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate email/phone)
- `500` - Internal Server Error

## Prisma Commands

### Useful Prisma Commands:

```bash
# Run migrations
npm run prisma:migrate

# Generate Prisma Client
npm run prisma:generate

# Open Prisma Studio (visual database browser)
npm run prisma:studio

# Reset database (caution: deletes all data)
npm run prisma:reset
```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET` | Secret key for JWT signing | `your-secret-key` |
| `JWT_EXPIRATION` | Token expiration time | `24h` |
| `NODE_ENV` | Environment mode | `development` or `production` |

## Security Best Practices

1. **Change JWT Secret** - Always use a strong, unique JWT secret in production
2. **Use HTTPS** - Enable HTTPS in production environment
3. **Environment Variables** - Never commit `.env` file to version control
4. **Password Requirements** - Enforce strong password policies
5. **Rate Limiting** - Implement rate limiting in production
6. **Input Validation** - All inputs are validated before processing
7. **Password Hashing** - All passwords are hashed with bcrypt

## Testing the API

### Using Swagger UI (Recommended)
1. Start the server: `npm run dev`
2. Open: `http://localhost:3000/api-docs`
3. Click "Authorize" button
4. Paste your JWT token from login response
5. Test endpoints directly from Swagger UI

### Using curl (See examples above)

### Using Postman
- Import the endpoints manually or create requests based on the examples

## Troubleshooting

### Issue: Cannot connect to database
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env file
- Verify database name exists: `createdb mini_crm_db`

### Issue: Prisma migrations fail
```bash
# Reset and recreate database
npm run prisma:reset
```

### Issue: JWT token errors
- Ensure JWT_SECRET is set in .env
- Verify token is sent in Authorization header as: `Bearer <token>`

### Issue: Port already in use
```bash
# Change PORT in .env file or kill process using port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Deployment

### Deploy to Render/Railway:

1. Push code to GitHub
2. Create account on Render.com or Railway.app
3. Connect your GitHub repository
4. Add environment variables in platform settings
5. Deploy!

### Docker Support (Optional):

```bash
# Build image
docker build -t mini-crm-api .

# Run container
docker run -p 3000:3000 mini-crm-api
```

## Production Checklist

- [ ] Change JWT_SECRET to a strong, random value
- [ ] Set NODE_ENV to `production`
- [ ] Enable HTTPS
- [ ] Set up proper logging
- [ ] Configure database backups
- [ ] Set up monitoring and alerting
- [ ] Implement rate limiting
- [ ] Review security headers
- [ ] Set up CI/CD pipeline

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for learning and development.

## Support

For issues or questions, please contact: `Assignment_Backend@prysmlabs.in`

---

**Last Updated:** January 27, 2026
**Version:** 1.0.0
