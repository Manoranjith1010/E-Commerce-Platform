# E-Commerce Platform - Full Stack Starter

A modern, production-ready e-commerce platform built with Next.js, React, Node.js, Express, PostgreSQL, and Prisma ORM.

## 🏗️ Architecture Overview

### Frontend
- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **API Client**: Axios with interceptors
- **Features**: SSR, Static Generation, API Routes

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + Refresh Tokens
- **Security**: Helmet, CORS, Password Hashing (bcryptjs)

### Database Models
- **Users**: Email, password, profile info, role-based access
- **Products**: Name, description, price, stock, images
- **Orders**: User orders with status tracking
- **Order Items**: Products in an order
- **Reviews**: Product reviews and ratings

## 📋 Prerequisites

- Node.js 18+ (LTS recommended)
- PostgreSQL 12+ (or use a managed service like Railway, Vercel Postgres)
- npm or yarn package manager
- Git

## ✅ Production Validation (One Command)

From repository root, run:

```bash
node scripts/validate-production.mjs
```

This validates the production path by checking environment keys (when local env files are present), running backend build, frontend lint, and frontend build.
See [DEPLOY_CHECKLIST.md](DEPLOY_CHECKLIST.md) for the full deployment checklist.

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ecommerce-starter
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your PostgreSQL connection string and JWT secrets
nano .env

# Setup database
npx prisma db push

# Optional: Seed database
npx prisma db seed

# Start development server
npm run dev
```

The backend will run on `http://localhost:3001`

### 3. Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Start development server
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🔐 Authentication Flow

### Registration
1. User submits email and password
2. Backend validates input
3. Password is hashed with bcryptjs (10 rounds)
4. User is created in database
5. JWT tokens are generated and returned

### Login
1. User submits credentials
2. Backend finds user by email
3. Password is compared with stored hash
4. JWT tokens are generated if credentials are valid
5. Tokens are stored in localStorage

### Token Refresh
1. When access token expires (15m default)
2. Client automatically sends refresh token
3. Backend validates refresh token
4. New access token is issued
5. Request is retried with new token

### Protected Routes
- All authenticated routes require Bearer token in Authorization header
- Middleware validates token before processing request
- Expired tokens trigger automatic refresh flow

## 📁 Project Structure

```
ecommerce-starter/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express server setup
│   │   ├── middleware/
│   │   │   └── auth.ts           # JWT verification middleware
│   │   ├── routes/
│   │   │   └── auth.ts           # Authentication endpoints
│   │   └── utils/
│   │       └── auth.ts           # JWT and password utilities
│   ├── prisma/
│   │   └── schema.prisma         # Database schema
│   ├── .env.example              # Environment template
│   ├── tsconfig.json             # TypeScript config
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx        # Root layout
│   │   │   ├── page.tsx          # Home page
│   │   │   ├── globals.css       # Global styles
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── products/
│   │   ├── lib/
│   │   │   └── api.ts            # Axios client
│   │   └── store/
│   │       └── authStore.ts      # Zustand auth store
│   ├── .env.local.example        # Environment template
│   ├── next.config.js            # Next.js config
│   ├── tailwind.config.ts        # Tailwind config
│   └── tsconfig.json             # TypeScript config
│
└── README.md
```

## 🔧 Environment Variables

### Backend (.env)
```
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"
JWT_SECRET="your-super-secret-jwt-key"
JWT_REFRESH_SECRET="your-super-secret-refresh-key"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
PORT=3001
NODE_ENV="development"
CORS_ORIGIN="http://localhost:3000"
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user (protected)

### Storefront and orders
- `GET /api/products` - List active products (`?search=` is supported)
- `GET /api/products/:id` - Get one active product
- `POST /api/orders` - Create an order and decrement stock (protected)
- `GET /api/orders` - List the signed-in user's orders (protected)
- `POST /api/admin/products` - Create a product (admin)
- `PATCH /api/admin/products/:id` - Update a product (admin)
- `DELETE /api/admin/products/:id` - Archive a product (admin)

Run `npm run db:seed` in `backend` after `prisma db push` to load the sample catalog. The frontend includes a searchable product grid, client-side cart, and authenticated checkout at `/cart`.

### Response Format
Success:
```json
{
  "user": {
    "id": "...",
    "email": "...",
    "firstName": "...",
    "lastName": "..."
  },
  "accessToken": "...",
  "refreshToken": "..."
}
```

Error:
```json
{
  "error": "Error message"
}
```

## 🗄️ Database Setup

### Initialize Database
```bash
# Create tables and apply migrations
npx prisma db push

# Generate Prisma client
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

## 🚢 Deployment

### Backend Deployment (Railway, Heroku, AWS)
1. Set environment variables on hosting platform
2. Run `npm run build` to compile TypeScript
3. Set start command to `npm start`
4. Ensure database is accessible

### Frontend Deployment (Vercel, Netlify)
1. Set `NEXT_PUBLIC_API_URL` to your backend URL
2. Connect repository to hosting platform
3. Deploy (automatic on push)
4. Backend URL should point to production API

## 🔒 Security Best Practices

- ✅ JWT tokens with expiration
- ✅ Refresh token rotation
- ✅ Password hashing with bcryptjs
- ✅ CORS configuration
- ✅ Helmet for HTTP headers
- ✅ Input validation with express-validator
- ✅ Environment variables for secrets

### Before Production
- [ ] Change all JWT secrets
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Configure proper CORS origins
- [ ] Set up database backups
- [ ] Enable rate limiting
- [ ] Add logging and monitoring
- [ ] Set up error tracking (Sentry, etc.)

## 📦 Available Scripts

### Backend
- `npm run dev` - Start development server
- `npm run build` - Compile TypeScript
- `npm start` - Run compiled server
- `npm run db:push` - Sync database schema
- `npm run db:generate` - Generate Prisma client
- `npm run db:seed` - Seed database with sample data

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📝 License

MIT License - feel free to use this starter for your projects

## 🆘 Troubleshooting

### Database Connection Issues
```bash
# Test PostgreSQL connection
psql $DATABASE_URL

# Reset database
npx prisma db push --force-reset
```

### Port Already in Use
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Token Issues
- Clear localStorage and restart
- Ensure JWT_SECRET matches between registrations
- Check token expiration times

### CORS Errors
- Verify CORS_ORIGIN matches frontend URL
- Check Authorization header format (Bearer <token>)

## 📖 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [JWT.io](https://jwt.io)

---

**Happy coding! 🎉**
