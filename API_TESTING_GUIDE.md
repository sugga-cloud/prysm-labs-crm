# API Testing Guide - Mini CRM Backend

This guide provides step-by-step instructions for testing all API endpoints using Swagger UI, curl, or Postman.

## Quick Start Testing

### 1. Start the Server

```bash
npm run dev
```

You should see:
```
✅ Server is running on http://localhost:3000
📚 Swagger documentation available at http://localhost:3000/api-docs
```

### 2. Test via Swagger UI (Recommended for Beginners)

Open your browser and go to: `http://localhost:3000/api-docs`

## Complete Testing Workflow

### Step 1: Register Admin User

**Swagger UI:**
1. Click on "POST /auth/register"
2. Click "Try it out"
3. Replace the JSON body with:
```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "AdminPassword123",
  "role": "ADMIN"
}
```
4. Click "Execute"

**Expected Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "ADMIN",
    "createdAt": "2024-01-27T12:00:00Z"
  }
}
```

**Curl Command:**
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

---

### Step 2: Register Employee User

**Swagger UI:**
1. Click on "POST /auth/register"
2. Click "Try it out"
3. Replace the JSON body with:
```json
{
  "name": "Employee User",
  "email": "employee@example.com",
  "password": "EmployeePassword123",
  "role": "EMPLOYEE"
}
```
4. Click "Execute"

**Curl Command:**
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

---

### Step 3: Login as Admin

**Swagger UI:**
1. Click on "POST /auth/login"
2. Click "Try it out"
3. Replace the JSON body with:
```json
{
  "email": "admin@example.com",
  "password": "AdminPassword123"
}
```
4. Click "Execute"
5. **Copy the `accessToken` value** from the response

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInJvbGUiOiJBRE1JTiIsImlhdCI6MTcwNjM1Nzc3OCwiZXhwIjoxNzA2NDQ0MTc4fQ.abc123...",
    "user": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@example.com",
      "role": "ADMIN"
    }
  }
}
```

**Curl Command:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "AdminPassword123"
  }'
```

---

### Step 4: Set Authorization Token in Swagger

1. Click the green "Authorize" button at the top of Swagger UI
2. Paste your `accessToken` in the text field (without "Bearer " prefix)
3. Click "Authorize"
4. Click "Close"

Now all subsequent requests will include your token automatically.

---

### Step 5: Get All Users (Admin Only)

**Swagger UI:**
1. Click on "GET /users"
2. Click "Try it out"
3. Set `page=1` and `limit=10` (defaults)
4. Click "Execute"

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": {
    "page": 1,
    "limit": 10,
    "totalRecords": 2,
    "totalPages": 1,
    "data": [
      {
        "id": 1,
        "name": "Admin User",
        "email": "admin@example.com",
        "role": "ADMIN",
        "createdAt": "2024-01-27T12:00:00Z"
      },
      {
        "id": 2,
        "name": "Employee User",
        "email": "employee@example.com",
        "role": "EMPLOYEE",
        "createdAt": "2024-01-27T12:05:00Z"
      }
    ]
  }
}
```

**Curl Command:**
```bash
curl -X GET "http://localhost:3000/users?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### Step 6: Create a Customer (Admin Only)

**Swagger UI:**
1. Click on "POST /customers"
2. Click "Try it out"
3. Replace the JSON body with:
```json
{
  "name": "Tech Solutions Inc",
  "email": "contact@techsolutions.com",
  "phone": "+1-555-0100",
  "company": "Tech Solutions"
}
```
4. Click "Execute"
5. **Copy the `id` value** from the response (you'll need it for creating tasks)

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Customer created successfully",
  "data": {
    "id": 1,
    "name": "Tech Solutions Inc",
    "email": "contact@techsolutions.com",
    "phone": "+1-555-0100",
    "company": "Tech Solutions",
    "createdAt": "2024-01-27T12:10:00Z",
    "updatedAt": "2024-01-27T12:10:00Z"
  }
}
```

**Curl Command:**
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

---

### Step 7: Get All Customers

**Swagger UI:**
1. Click on "GET /customers"
2. Click "Try it out"
3. Leave default pagination values
4. Click "Execute"

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Customers retrieved successfully",
  "data": {
    "page": 1,
    "limit": 10,
    "totalRecords": 1,
    "totalPages": 1,
    "data": [
      {
        "id": 1,
        "name": "Tech Solutions Inc",
        "email": "contact@techsolutions.com",
        "phone": "+1-555-0100",
        "company": "Tech Solutions",
        "createdAt": "2024-01-27T12:10:00Z",
        "updatedAt": "2024-01-27T12:10:00Z"
      }
    ]
  }
}
```

---

### Step 8: Create a Task (Admin Only)

**Swagger UI:**
1. Click on "POST /tasks"
2. Click "Try it out"
3. Replace the JSON body with:
```json
{
  "title": "Follow up with client",
  "description": "Call to discuss project requirements",
  "assignedTo": 2,
  "customerId": 1,
  "status": "PENDING"
}
```
4. Click "Execute"

**Note:** `assignedTo: 2` refers to the Employee user created in Step 2, `customerId: 1` refers to the customer created in Step 6

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": 1,
    "title": "Follow up with client",
    "description": "Call to discuss project requirements",
    "status": "PENDING",
    "assignedToId": 2,
    "customerId": 1,
    "createdAt": "2024-01-27T12:15:00Z",
    "updatedAt": "2024-01-27T12:15:00Z",
    "assignedTo": {
      "id": 2,
      "name": "Employee User",
      "email": "employee@example.com"
    },
    "customer": {
      "id": 1,
      "name": "Tech Solutions Inc",
      "email": "contact@techsolutions.com",
      "phone": "+1-555-0100"
    }
  }
}
```

**Curl Command:**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Follow up with client",
    "description": "Call to discuss project requirements",
    "assignedTo": 2,
    "customerId": 1,
    "status": "PENDING"
  }'
```

---

### Step 9: Get All Tasks (Admin View)

**Swagger UI:**
1. Click on "GET /tasks"
2. Click "Try it out"
3. Click "Execute"

**Expected Response (200):** Shows all tasks (since logged in as ADMIN)
```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "Follow up with client",
      "description": "Call to discuss project requirements",
      "status": "PENDING",
      "assignedToId": 2,
      "customerId": 1,
      "createdAt": "2024-01-27T12:15:00Z",
      "updatedAt": "2024-01-27T12:15:00Z",
      "assignedTo": {
        "id": 2,
        "name": "Employee User",
        "email": "employee@example.com"
      },
      "customer": {
        "id": 1,
        "name": "Tech Solutions Inc",
        "email": "contact@techsolutions.com",
        "phone": "+1-555-0100"
      }
    }
  ]
}
```

---

### Step 10: Update Task Status

**Swagger UI:**
1. Click on "PATCH /tasks/{id}/status"
2. Click "Try it out"
3. Set `id = 1`
4. Replace the JSON body with:
```json
{
  "status": "IN_PROGRESS"
}
```
5. Click "Execute"

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Task status updated successfully",
  "data": {
    "id": 1,
    "title": "Follow up with client",
    "description": "Call to discuss project requirements",
    "status": "IN_PROGRESS",
    "assignedToId": 2,
    "customerId": 1,
    "createdAt": "2024-01-27T12:15:00Z",
    "updatedAt": "2024-01-27T12:20:00Z",
    "assignedTo": {
      "id": 2,
      "name": "Employee User",
      "email": "employee@example.com"
    },
    "customer": {
      "id": 1,
      "name": "Tech Solutions Inc",
      "email": "contact@techsolutions.com",
      "phone": "+1-555-0100"
    }
  }
}
```

**Curl Command:**
```bash
curl -X PATCH http://localhost:3000/tasks/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "status": "IN_PROGRESS"
  }'
```

---

## Error Testing

### Test 1: Invalid Credentials
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "WrongPassword"
  }'
```
**Expected Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password",
  "error": "Unauthorized"
}
```

### Test 2: Missing Token
```bash
curl -X GET http://localhost:3000/users
```
**Expected Response (401):**
```json
{
  "success": false,
  "message": "Missing or invalid authorization token",
  "error": "Unauthorized"
}
```

### Test 3: Employee Trying Admin Operation
1. Login as Employee (use `employee@example.com` credentials)
2. Copy the token
3. Try to create a customer (POST /customers)
**Expected Response (403):**
```json
{
  "success": false,
  "message": "Access denied. Insufficient permissions.",
  "error": "Forbidden"
}
```

### Test 4: Duplicate Email
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Another User",
    "email": "admin@example.com",
    "password": "Password123"
  }'
```
**Expected Response (409):**
```json
{
  "success": false,
  "message": "Email already registered",
  "error": "Conflict"
}
```

### Test 5: Duplicate Customer Email
1. Create a customer first
2. Try to create another with the same email
**Expected Response (409):**
```json
{
  "success": false,
  "message": "Customer with this email already exists",
  "error": "Conflict"
}
```

---

## Testing with Postman

### Import Collection

1. Download the provided `Mini-CRM-API.postman_collection.json` file
2. Open Postman
3. Click "Import" → "Upload Files"
4. Select the JSON file
5. The collection with all endpoints will be imported

### Set Environment Variables

1. In Postman, create a new environment
2. Add variables:
   - `base_url`: `http://localhost:3000`
   - `access_token`: (leave empty, will be filled after login)

3. Run requests in order:
   - Register → Login → Copy token to access_token variable → Test other endpoints

---

## Employee User Testing

### Login as Employee
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "employee@example.com",
    "password": "EmployeePassword123"
  }'
```

### Get Their Tasks (Should only see assigned tasks)
```bash
curl -X GET http://localhost:3000/tasks \
  -H "Authorization: Bearer EMPLOYEE_TOKEN_HERE"
```

### Update Their Task Status
```bash
curl -X PATCH http://localhost:3000/tasks/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer EMPLOYEE_TOKEN_HERE" \
  -d '{
    "status": "DONE"
  }'
```

### Try to Update Someone Else's Task (Should fail)
```bash
curl -X PATCH http://localhost:3000/tasks/2/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer EMPLOYEE_TOKEN_HERE" \
  -d '{
    "status": "DONE"
  }'
```
**Expected Response (403):**
```json
{
  "success": false,
  "message": "You can only update your own tasks",
  "error": "Forbidden"
}
```

---

## Health Check

```bash
curl http://localhost:3000/health
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-27T12:00:00.000Z"
}
```

---

## Summary Checklist

- [ ] Register Admin User
- [ ] Register Employee User
- [ ] Login as Admin
- [ ] Get All Users
- [ ] Create Customer
- [ ] Get All Customers
- [ ] Create Task
- [ ] Get All Tasks
- [ ] Update Task Status
- [ ] Test error scenarios
- [ ] Login as Employee and verify permissions
- [ ] Check Swagger documentation

All endpoints should be working correctly if you can complete these steps!
