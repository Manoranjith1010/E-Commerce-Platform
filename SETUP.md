# E-Commerce Starter - Setup Guide

## Prerequisites Installation

### 1. Install Node.js
- Download from https://nodejs.org/ (LTS version recommended)
- Verify installation: `node --version` and `npm --version`

### 2. Install PostgreSQL
Choose one option:

**Option A: Local Installation**
- Download from https://www.postgresql.org/download/
- Follow installation instructions for your OS
- Create a superuser if prompted

**Option B: Docker (Recommended for Development)**
```bash
# Install Docker from https://www.docker.com/

# Start PostgreSQL with Docker Compose (from project root)
docker-compose up -d
```

**Option C: Managed Service**
- Vercel Postgres: https://vercel.com/postgres
- Railway: https://railway.app/
- Neon: https://neon.tech/
- Supabase: https://supabase.com/

### 3. Install Git
- Download from https://git-scm.com/
- Verify: `git --version`

## Full Setup Instructions

### Step 1: Clone and Install Backend

```bash
# Navigate to project
cd ecommerce-starter/backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
```

### Step 2: Configure Database Connection

Edit `backend/.env`:

**For Local PostgreSQL:**
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/ecommerce"
```

**For Docker Compose:**
```
DATABASE_URL="postgresql://ecommerce_user:ecommerce_password@localhost:5432/ecommerce"
```

**For Vercel Postgres:**
```
DATABASE_URL="postgresql://..."
```

### Step 3: Setup Database Schema

```bash
cd backend

# Create database tables
npx prisma db push

# Open Prisma Studio (optional - visual database explorer)
npx prisma studio
```

### Step 4: Configure JWT Secrets

Edit `backend/.env` and set secure secrets:

```bash
JWT_SECRET="your-very-long-random-secret-key-change-this-12345"
JWT_REFRESH_SECRET="your-very-long-random-refresh-secret-key-67890"
```

Generate secure secrets:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 5: Start Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
Server is running on port 3001
```

Visit: http://localhost:3001/api/health

### Step 6: Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment file
cp .env.local.example .env.local
```

### Step 7: Start Frontend Server

```bash
npm run dev
```

Expected output:
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

Visit: http://localhost:3000

## Testing the Application

### 1. Homepage
- Open http://localhost:3000
- Should display welcome page with shop/login buttons

### 2. User Registration
1. Click "Sign In" → "Register here"
2. Fill in email, password, name
3. Click "Create Account"
4. Should redirect to home and show logged-in state

### 3. User Login
1. Logout if already logged in
2. Click "Login"
3. Enter registered email and password
4. Should redirect to home

### 4. API Testing

**Using cURL or Postman:**

Register:
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

Login:
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Get Current User (replace TOKEN with your accessToken):
```bash
curl -X GET http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

## Environment Variables Reference

### Backend (.env)
| Variable | Example | Description |
|----------|---------|-------------|
| DATABASE_URL | postgresql://... | PostgreSQL connection string |
| JWT_SECRET | abc123... | Secret for signing access tokens |
| JWT_REFRESH_SECRET | xyz789... | Secret for signing refresh tokens |
| JWT_EXPIRES_IN | 15m | Access token expiration time |
| JWT_REFRESH_EXPIRES_IN | 7d | Refresh token expiration time |
| PORT | 3001 | Server port |
| NODE_ENV | development | Environment (development/production) |
| CORS_ORIGIN | http://localhost:3000 | Frontend URL for CORS |

### Frontend (.env.local)
| Variable | Example | Description |
|----------|---------|-------------|
| NEXT_PUBLIC_API_URL | http://localhost:3001 | Backend API URL |

## Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:**
- Start PostgreSQL service
- Or start Docker: `docker-compose up -d`
- Verify DATABASE_URL in .env

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3001
```
**Solution:**
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or use different port
PORT=3002 npm run dev
```

### Module Not Found Error
**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Prisma Client Error
```
Error: @prisma/client did not initialize
```
**Solution:**
```bash
cd backend
npx prisma generate
npx prisma db push
```

### CORS Error in Browser
**Solution:**
- Verify CORS_ORIGIN in backend .env matches frontend URL
- Check Authorization header includes "Bearer" prefix

## Database Management

### View Database Contents
```bash
cd backend
npx prisma studio
```
Opens http://localhost:5555

### Reset Database (Careful!)
```bash
cd backend
npx prisma db push --force-reset
```

### Backup Database
**PostgreSQL:**
```bash
pg_dump ecommerce > backup.sql
```

### Restore Database
**PostgreSQL:**
```bash
psql ecommerce < backup.sql
```

## Development Workflow

1. **Start services:**
   ```bash
   # Terminal 1: Database
   docker-compose up -d
   
   # Terminal 2: Backend
   cd backend && npm run dev
   
   # Terminal 3: Frontend
   cd frontend && npm run dev
   ```

2. **Access:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001
   - Database: http://localhost:5555 (Prisma Studio)

3. **Hot Reload:**
   - Backend: Automatic with ts-node
   - Frontend: Automatic with Next.js dev server
   - Database schema: `npx prisma db push`

## Next Steps

1. **Create Product Routes** - Add POST/GET/DELETE for products
2. **Add Order Management** - Create order endpoints
3. **Implement Shopping Cart** - Add cart state management
4. **Payment Integration** - Add Stripe or PayPal
5. **Admin Dashboard** - Create admin panel
6. **Search & Filtering** - Add product search
7. **Reviews System** - Implement product reviews
8. **Email Notifications** - Add SendGrid or similar
9. **Testing** - Add unit and integration tests
10. **Deployment** - Deploy to production

## Performance Tips

- Enable database query logging in development
- Use Prisma query optimization
- Implement API rate limiting
- Add caching (Redis)
- Use CDN for images
- Enable gzip compression

## Security Checklist

- [ ] Change all default secrets
- [ ] Enable HTTPS in production
- [ ] Set secure CORS origins
- [ ] Add rate limiting
- [ ] Enable database encryption
- [ ] Use strong passwords
- [ ] Enable SQL injection prevention
- [ ] Add input validation
- [ ] Log security events
- [ ] Regular dependency updates

## Getting Help

- Check README.md for architecture overview
- Review source code comments
- Check Prisma docs: https://www.prisma.io/docs/
- Check Next.js docs: https://nextjs.org/docs
- Check Express docs: https://expressjs.com

Good luck! 🚀
