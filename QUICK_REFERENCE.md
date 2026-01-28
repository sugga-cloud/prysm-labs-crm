# Mini CRM Backend - Quick Reference Card

## Quick Start (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Start PostgreSQL with Docker
docker-compose up -d

# 3. Run database migrations
npm run prisma:migrate

# 4. Start development server
npm run dev

# 5. Open Swagger UI
Open: http://localhost:3000/api-docs
```

## Database

Start PostgreSQL:
```bash
docker-compose up -d
```

Access PgAdmin:
```
http://localhost:5050
Email: admin@example.com
Password: admin
```

## Authentication

**Register Admin:**
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@example.com","password":"Admin123","role":"ADMIN"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin123"}'
```

Copy the `accessToken` and use it in requests:
```bash
Authorization: Bearer <token>
```

## Core Endpoints

### Auth
- `POST /auth/register` - Register user
- `POST /auth/login` - Login user

### Users (Admin)
- `GET /users` - List users
- `GET /users/1` - Get user
- `PATCH /users/1` - Update role

### Customers
- `POST /customers` - Create (Admin)
- `GET /customers` - List all
- `GET /customers/1` - Get one
- `PATCH /customers/1` - Update (Admin)
- `DELETE /customers/1` - Delete (Admin)

### Tasks
- `POST /tasks` - Create (Admin)
- `GET /tasks` - List (filtered by role)
- `PATCH /tasks/1/status` - Update status

## Environment Variables

```env
PORT=3000
DATABASE_URL=postgresql://postgres:password@localhost:5432/mini_crm_db
JWT_SECRET=your-secret-key
JWT_EXPIRATION=24h
NODE_ENV=development
```

## Scripts

```bash
npm run dev                 # Start dev server
npm run build              # Build for production
npm start                  # Run production build
npm run prisma:migrate     # Run database migrations
npm run prisma:studio      # Open Prisma Studio
npm run prisma:reset       # Reset database (CAUTION)
npm run prisma:generate    # Generate Prisma Client
```

## Project Structure

```
src/
├── controllers/  # Request handlers
├── services/     # Business logic
├── routes/       # API routes
├── middleware/   # Auth middleware
├── types/        # Interfaces
├── config/       # Swagger
└── index.ts      # Main app
```

## Error Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | Success | GET request ok |
| 201 | Created | POST success |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate email/phone |
| 500 | Server Error | Internal error |

## Roles

### ADMIN
- ✓ Register, login
- ✓ View all users, update roles
- ✓ Create, read, update, delete customers
- ✓ Create tasks, view all
- ✓ Update any task status

### EMPLOYEE
- ✓ Register, login
- ✓ View customers (read-only)
- ✓ View assigned tasks only
- ✓ Update own task status only

## Common Tasks

### Create Admin User
```bash
POST /auth/register
{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "SecurePass123",
  "role": "ADMIN"
}
```

### Create Customer
```bash
POST /customers
Authorization: Bearer <admin-token>
{
  "name": "Company Name",
  "email": "contact@company.com",
  "phone": "+1-555-0100",
  "company": "Company"
}
```

### Create Task
```bash
POST /tasks
Authorization: Bearer <admin-token>
{
  "title": "Task Title",
  "description": "Task description",
  "assignedTo": 2,
  "customerId": 1,
  "status": "PENDING"
}
```

### Get Tasks (Role-Based)
```bash
GET /tasks
Authorization: Bearer <token>
```

### Update Task Status
```bash
PATCH /tasks/1/status
Authorization: Bearer <token>
{
  "status": "IN_PROGRESS"
}
```

## Documentation Files

| File | Purpose |
|------|---------|
| README.md | Setup & API docs |
| API_TESTING_GUIDE.md | Testing guide |
| DEPLOYMENT_GUIDE.md | Production deployment |
| GIT_COMMIT_GUIDE.md | Git best practices |
| PROJECT_SUMMARY.md | Project overview |
| Postman Collection | API testing tool |

## Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Access PostgreSQL
docker-compose exec postgres psql -U postgres

# Reset database
docker-compose down -v
docker-compose up -d
```

## Troubleshooting

**Port 5432 already in use:**
```bash
docker-compose down
# Or change port in docker-compose.yml
```

**Database connection failed:**
```bash
# Check DATABASE_URL
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL
```

**Build errors:**
```bash
npm install
npm run build
```

**Migration errors:**
```bash
npm run prisma:reset  # CAUTION: Deletes all data
npm run prisma:migrate
```

## Testing Workflow

1. **Register** → POST /auth/register
2. **Login** → POST /auth/login (get token)
3. **Create Customer** → POST /customers
4. **Create Task** → POST /tasks
5. **Get Tasks** → GET /tasks
6. **Update Status** → PATCH /tasks/1/status

## API Documentation

**Swagger UI:**
```
http://localhost:3000/api-docs
```

**Health Check:**
```bash
curl http://localhost:3000/health
```

## Production Checklist

- [ ] Change JWT_SECRET to strong random value
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Use strong database password
- [ ] Enable database backups
- [ ] Set up monitoring
- [ ] Configure rate limiting
- [ ] Test error scenarios

## Deployment Platforms

### Render.com
1. Create PostgreSQL database
2. Create Web Service
3. Set environment variables
4. Deploy from GitHub

### Railway.app
1. Connect GitHub repo
2. Add PostgreSQL service
3. Set environment variables
4. Auto-deploy on push

## Support

Email: Assignment_Backend@prysmlabs.in

---

**Version:** 1.0.0  
**Updated:** January 27, 2026  
**Status:** Ready for Production
