# Deployment Guide - Mini CRM Backend

This guide provides step-by-step instructions to deploy the Mini CRM Backend API to production environments.

## Table of Contents

1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Render.com Deployment](#rendercom-deployment)
4. [Railway.app Deployment](#railwayapp-deployment)
5. [Production Checklist](#production-checklist)

---

## Local Development

### Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env

# 3. Start PostgreSQL (with Docker)
docker-compose up -d

# 4. Run database migrations
npm run prisma:migrate

# 5. Start development server
npm run dev
```

The server will run on `http://localhost:3000`

---

## Docker Deployment

### Using Docker Compose (Recommended for Local/Testing)

```bash
# 1. Clone the repository
git clone https://github.com/sugga-cloud/prysm-labs-crm
cd prysm-labs-crm

# 2. Update .env if needed
# DATABASE_URL should point to postgres service: postgresql://postgres:password@postgres:5432/mini_crm_db

# 3. Start all services
docker-compose up -d

# 4. Run migrations (first time only)
docker-compose exec app npm run prisma:migrate
```

**What happens:**
- PostgreSQL database starts on port 5432
- PgAdmin starts on port 5050 (for database management)
- Application ready to use

**Stop services:**
```bash
docker-compose down

# Or with volume cleanup:
docker-compose down -v
```

### Using Docker Build (For Production Images)

```bash
# Build image
docker build -t mini-crm-api:latest .

# Run container
docker run -d \
  --name mini-crm-api \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:password@host:5432/mini_crm_db" \
  -e JWT_SECRET="your-secret-key" \
  mini-crm-api:latest
```

---

## Render.com Deployment

Render is a simple platform for deploying web applications with built-in PostgreSQL support.

### Step 1: Prepare Repository

1. Push your code to GitHub
2. Make sure you have a `package.json` with correct scripts
3. Ensure `.env` is in `.gitignore`

### Step 2: Create PostgreSQL Database

1. Go to [Render.com](https://render.com)
2. Sign up/Login
3. Click "New +" → "PostgreSQL"
4. Fill in details:
   - Name: `mini-crm-db`
   - Database: `mini_crm_db`
   - User: `postgres`
5. Click "Create Database"
6. Copy the **Internal Database URL**

### Step 3: Create Web Service

1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Fill in details:
   - Name: `mini-crm-api`
   - Runtime: `Node`
   - Build Command: `npm install && npm run prisma:migrate && npm run build`
   - Start Command: `npm start`
4. Click "Advanced" and add environment variables:
   - `DATABASE_URL`: (paste the Internal Database URL)
   - `JWT_SECRET`: (generate a secure key)
   - `NODE_ENV`: `production`
   - `PORT`: `3000`
5. Click "Create Web Service"

### Step 4: Deploy

- Render will automatically deploy from your GitHub repository
- View logs in the dashboard
- Access your API at the provided URL (e.g., `https://mini-crm-api.onrender.com`)

### Step 5: Run Initial Setup (if needed)

Via the Render dashboard:
1. Go to "Shell" tab
2. Run: `npm run prisma:migrate`

---

## Railway.app Deployment

Railway is another excellent option with easy PostgreSQL integration.

### Step 1: Prepare Repository

1. Push code to GitHub
2. Create a `railway.json` file:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "nixpacks"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "on_failure",
    "restartPolicyMaxRetries": 5
  }
}
```

3. Commit and push

### Step 2: Deploy to Railway

1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will auto-detect Node.js and deploy

### Step 3: Add PostgreSQL

1. In Railway dashboard, click "Add Service"
2. Select "PostgreSQL"
3. Railway creates the database automatically
4. Environment variables are automatically set

### Step 4: Configure Environment Variables

1. In your Railway project, go to "Variables"
2. Add:
   - `JWT_SECRET`: (generate secure key)
   - `NODE_ENV`: `production`
   - DATABASE_URL is auto-generated

### Step 5: Deploy

```bash
# After pushing changes to GitHub
railway up

# Or use GitHub integration (auto-deploy on push)
```

---

## Environment Variables for Production

### Required Variables

```env
# Server
PORT=3000
NODE_ENV=production

# Database
DATABASE_URL=postgresql://user:password@host:5432/mini_crm_db

# JWT
JWT_SECRET=your-super-secure-random-key-min-32-chars
JWT_EXPIRATION=24h
```

### Generate Secure JWT Secret

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Using OpenSSL
openssl rand -hex 32
```

---

## Database Setup on Remote Servers

### First-Time Setup

1. Connect to your database:
```bash
psql -U postgres -h your-db-host
```

2. Create database (if not auto-created):
```sql
CREATE DATABASE mini_crm_db;
```

3. Run migrations:
```bash
npm run prisma:migrate
```

4. Verify tables:
```bash
npm run prisma:studio
```

---

## Production Checklist

### Security

- [ ] Change JWT_SECRET to a strong, random value
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS/SSL
- [ ] Use strong database password
- [ ] Enable database backups
- [ ] Set up firewall rules
- [ ] Implement rate limiting
- [ ] Add CORS restrictions
- [ ] Validate all inputs
- [ ] Use environment variables for secrets

### Performance

- [ ] Enable database connection pooling
- [ ] Set up caching (Redis optional)
- [ ] Optimize database queries
- [ ] Monitor application logs
- [ ] Set up error tracking (Sentry optional)
- [ ] Enable compression middleware
- [ ] Optimize static assets

### Monitoring & Logging

- [ ] Set up application monitoring
- [ ] Configure log aggregation
- [ ] Set up alerts for errors
- [ ] Monitor database performance
- [ ] Track API usage metrics
- [ ] Set up uptime monitoring

### Backup & Recovery

- [ ] Configure automated database backups
- [ ] Test backup restoration
- [ ] Document recovery procedures
- [ ] Set up disaster recovery plan
- [ ] Regular security audits

---

## Troubleshooting Deployment

### Issue: Database Connection Failed

**Check:**
```bash
# Verify DATABASE_URL
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL
```

**Solution:**
- Ensure DATABASE_URL format is correct
- Check database host/port are accessible
- Verify database credentials
- Check firewall rules

### Issue: Migrations Failed

```bash
# Check migration status
npm run prisma:migrate status

# Reset and retry (caution: deletes data)
npm run prisma:reset
```

### Issue: Port Already in Use

Change PORT in environment variables or:
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Issue: Out of Memory

```bash
# Increase Node.js heap size
NODE_OPTIONS=--max-old-space-size=4096 npm start
```

---

## Monitoring & Maintenance

### View Logs

**Render:**
- Dashboard → Logs tab

**Railway:**
- Dashboard → Logs tab

**Local Docker:**
```bash
docker-compose logs -f app
```

### Update Application

**GitHub Auto-Deploy:**
- Push changes → Auto-deploys to Render/Railway

**Manual Deploy:**
```bash
# Render CLI
render deploy

# Railway CLI
railway up
```

### Database Maintenance

```bash
# Backup database
pg_dump $DATABASE_URL > backup.sql

# Restore from backup
psql $DATABASE_URL < backup.sql

# Check database size
SELECT pg_size_pretty(pg_database_size('mini_crm_db'));
```

---

## Performance Optimization

### Database Optimization

```bash
# Run Prisma studio to analyze queries
npm run prisma:studio

# Check slow queries
SELECT query, calls, total_time FROM pg_stat_statements ORDER BY total_time DESC LIMIT 10;
```

### Application Optimization

1. Enable compression:
```typescript
app.use(compression());
```

2. Add caching headers
3. Implement pagination (already done)
4. Use connection pooling
5. Monitor memory usage

---

## Cost Estimation

### Render.com
- PostgreSQL: $7/month (starter)
- Web Service: $0-15/month (free tier available)
- **Estimated: $10-20/month**

### Railway.app
- Similar pricing to Render
- **Estimated: $10-20/month**

### AWS/DigitalOcean/Heroku
- May be more expensive but more powerful
- **Estimated: $20-100+/month**

---

## Support & Resources

- [Render Documentation](https://render.com/docs)
- [Railway Documentation](https://railway.app/docs)
- [Prisma Deployment Guide](https://www.prisma.io/docs/guides/deployment)
- [Node.js Best Practices](https://nodejs.org/en/docs/)

---

## Contact

For deployment issues or questions, contact: `Assignment_Backend@prysmlabs.in`

---

**Last Updated:** January 27, 2026
**Version:** 1.0.0
