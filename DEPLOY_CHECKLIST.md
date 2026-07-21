# Production Deployment Checklist

Use this checklist before and during deployment.

## One-command validation

Run this from the repository root:

```bash
node scripts/validate-production.mjs
```

Expected behavior:
- Runs backend build
- Runs frontend lint
- Runs frontend production build
- Verifies expected env keys in local env files when present

## Environment configuration

### Backend required variables
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_EXPIRES_IN`
- `JWT_REFRESH_EXPIRES_IN`
- `PORT`
- `NODE_ENV=production`
- `CORS_ORIGIN` (must match frontend URL)

### Frontend required variables
- `NEXT_PUBLIC_API_URL` (must point to deployed backend base URL)

## Backend deploy steps

1. Install dependencies.
2. Run `npm run build` in `backend`.
3. Run database sync/migrations according to your workflow.
4. Start with `npm start` in `backend`.
5. Verify health endpoint and auth routes.

## Frontend deploy steps

1. Install dependencies.
2. Run `npm run build` in `frontend`.
3. Start with `npm run start` (or platform default for Next.js).
4. Confirm frontend can call backend API URL set in `NEXT_PUBLIC_API_URL`.

## Post-deploy smoke checks

1. Open home page and products page.
2. Register a new user.
3. Log in and verify authenticated user state.
4. Check browser console and backend logs for errors.
5. Confirm CORS and token refresh behavior.

## Recommended hardening

- Rotate JWT secrets.
- Enforce HTTPS.
- Add rate limiting and request logging.
- Enable error monitoring.
- Ensure database backup policy is active.