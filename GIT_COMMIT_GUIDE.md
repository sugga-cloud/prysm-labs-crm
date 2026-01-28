# Git Commit Guidelines

## Commit Message Format

Follow this format for clear commit history:

```
<type>(<scope>): <subject>

<body>

<footer>
```

## Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that don't affect code meaning (formatting, missing semicolons, etc.)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Code change that improves performance
- **test**: Adding or updating tests
- **chore**: Changes to build process, dependencies, or tools
- **init**: Initial project setup

## Examples

### Setup & Infrastructure

```
git add .
git commit -m "init: Initial project setup with Node.js, Express, Prisma"
git commit -m "chore: Configure Prisma schema and PostgreSQL connection"
```

### Features

```
git commit -m "feat(auth): Implement user registration and login with JWT"
git commit -m "feat(auth): Add password hashing with bcrypt"
git commit -m "feat(users): Add admin endpoints for user management"
git commit -m "feat(customers): Implement CRUD operations for customers"
git commit -m "feat(customers): Add pagination and search functionality"
git commit -m "feat(tasks): Implement task management with role-based access"
git commit -m "feat(tasks): Add task status update functionality"
```

### Documentation

```
git commit -m "docs: Add comprehensive README.md"
git commit -m "docs: Add API testing guide and curl examples"
git commit -m "docs: Add deployment guide for Render and Railway"
```

### Configuration

```
git commit -m "chore: Add Swagger/OpenAPI documentation setup"
git commit -m "chore: Configure Docker and docker-compose"
git commit -m "chore: Add Postman collection for API testing"
```

### Middleware & Authentication

```
git commit -m "feat(middleware): Implement JWT authentication middleware"
git commit -m "feat(middleware): Add role-based authorization middleware"
```

### Database

```
git commit -m "chore: Create initial database schema with Prisma migrations"
git commit -m "feat(db): Add relationships between User, Customer, and Task models"
```

### Testing & Validation

```
git commit -m "feat(validation): Add input validation for all endpoints"
git commit -m "feat(validation): Add email format and unique constraint validation"
```

### Error Handling

```
git commit -m "feat(error-handling): Implement comprehensive error handling"
git commit -m "feat(error-handling): Add proper HTTP status codes"
```

## Commit Best Practices

1. **Make atomic commits** - One feature/fix per commit
2. **Write descriptive messages** - Future you will thank you
3. **Reference issues** - If applicable, add issue number
4. **Keep commits small** - Easy to review and revert if needed

## Example Commit History

```
* commit abc1234 (HEAD -> main)
|   feat(tasks): Add task status update functionality
|
* commit def5678
|   feat(tasks): Implement task management with role-based access
|
* commit ghi9012
|   feat(customers): Add pagination and search functionality
|
* commit jkl3456
|   feat(customers): Implement CRUD operations for customers
|
* commit mno7890
|   feat(users): Add admin endpoints for user management
|
* commit pqr1234
|   feat(auth): Add password hashing with bcrypt
|
* commit stu5678
|   feat(auth): Implement user registration and login with JWT
|
* commit vwx9012
|   chore: Configure Prisma schema and PostgreSQL connection
|
* commit yza3456
|   init: Initial project setup with Node.js, Express, Prisma
```

## Quick Git Commands

```bash
# View commit log in oneline format
git log --oneline

# View detailed commit history
git log --pretty=format:"%h %s %an"

# View changes before commit
git diff

# Stage specific files
git add <filename>

# Commit with message
git commit -m "type(scope): description"

# Amend last commit
git commit --amend

# View commit history with graph
git log --graph --oneline --all
```

## Initial Setup Commits

Here's a recommended sequence of commits for setting up the project:

```bash
# 1. Initial setup
git init
git add .
git commit -m "init: Initial project setup with Node.js, Express, Prisma"

# 2. Core infrastructure
git commit -m "chore: Configure Prisma schema and PostgreSQL"
git commit -m "chore: Setup TypeScript and project structure"

# 3. Authentication
git commit -m "feat(auth): Implement JWT-based authentication"
git commit -m "feat(auth): Add user registration and login endpoints"
git commit -m "feat(middleware): Add JWT and role-based authorization middleware"

# 4. User Management
git commit -m "feat(users): Add admin-only user management endpoints"

# 5. Customer Management
git commit -m "feat(customers): Implement customer CRUD operations"
git commit -m "feat(customers): Add pagination and search functionality"

# 6. Task Management
git commit -m "feat(tasks): Implement task management with role-based access"
git commit -m "feat(tasks): Add task status update functionality"

# 7. API Documentation
git commit -m "chore: Setup Swagger/OpenAPI documentation"

# 8. Testing & Documentation
git commit -m "docs: Add comprehensive README and setup instructions"
git commit -m "docs: Add API testing guide"
git commit -m "chore: Add Postman collection for API testing"

# 9. Deployment
git commit -m "chore: Add Docker and docker-compose configuration"
git commit -m "docs: Add deployment guide for Render and Railway"

# 10. Final Polish
git commit -m "chore: Fix TypeScript compilation errors"
git commit -m "fix: Add missing type definitions"
```

## Branching Strategy (Optional)

For team projects, consider:

```
main (production)
  └── develop (staging)
      ├── feature/auth
      ├── feature/customers
      ├── feature/tasks
      └── bugfix/validation
```

```bash
# Create feature branch
git checkout -b feature/auth

# Work on feature
git add .
git commit -m "feat(auth): Add login functionality"

# Merge to develop
git checkout develop
git merge feature/auth

# Delete feature branch
git branch -d feature/auth
```

---

For this assignment, focus on clean, descriptive commit messages that show clear progression of features!
