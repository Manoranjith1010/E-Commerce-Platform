import { Router, type Request, type Response } from "express";
import { body, validationResult } from "express-validator";
import { comparePassword, createAuthTokens, hashPassword, verifyRefreshToken } from "../lib/auth.js";
import {
  createUser,
  findUserByEmail,
  findUserById,
  getUserIdByRefreshToken,
  rotateRefreshToken,
  storeRefreshToken,
} from "../lib/store.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";

const router = Router();

const registrationValidation = [
  body("email").isEmail().withMessage("A valid email is required"),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
  body("firstName").trim().notEmpty().withMessage("First name is required"),
  body("lastName").trim().notEmpty().withMessage("Last name is required"),
];

const loginValidation = [
  body("email").isEmail().withMessage("A valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

function serializeUser(user: { id: string; email: string; firstName: string; lastName: string; role: string; createdAt: Date; updatedAt: Date }) {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

router.post("/register", registrationValidation, async (req: Request, res: Response) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    res.status(400).json({ error: errors.array()[0]?.msg ?? "Invalid request" });
    return;
  }

  const { email, password, firstName, lastName } = req.body as {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  };

  if (await findUserByEmail(email)) {
    res.status(409).json({ error: "Email is already registered" });
    return;
  }

  const passwordHash = await hashPassword(password);
  const user = await createUser({
    email,
    passwordHash,
    firstName,
    lastName,
    role: "customer",
  });

  const tokens = createAuthTokens({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  storeRefreshToken(tokens.refreshToken, user.id);

  res.status(201).json({
    user: serializeUser(user),
    ...tokens,
  });
});

router.post("/login", loginValidation, async (req: Request, res: Response) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    res.status(400).json({ error: errors.array()[0]?.msg ?? "Invalid request" });
    return;
  }

  const { email, password } = req.body as { email: string; password: string };
  const user = await findUserByEmail(email);

  if (!user) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const passwordMatches = await comparePassword(password, user.passwordHash);

  if (!passwordMatches) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const tokens = createAuthTokens({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  storeRefreshToken(tokens.refreshToken, user.id);

  res.json({
    user: serializeUser(user),
    ...tokens,
  });
});

router.post("/refresh", async (req: Request, res: Response) => {
  const refreshToken = typeof req.body?.refreshToken === "string" ? req.body.refreshToken : "";

  if (!refreshToken) {
    res.status(400).json({ error: "Refresh token is required" });
    return;
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const storedUserId = getUserIdByRefreshToken(refreshToken);

    if (!storedUserId || storedUserId !== decoded.sub) {
      res.status(401).json({ error: "Invalid refresh token" });
      return;
    }

    const user = await findUserById(decoded.sub);

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    const tokens = createAuthTokens({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    rotateRefreshToken(refreshToken, tokens.refreshToken, user.id);

    res.json({
      user: serializeUser(user),
      ...tokens,
    });
  } catch {
    res.status(401).json({ error: "Invalid refresh token" });
  }
});

router.get("/me", requireAuth, async (req: Request, res: Response) => {
  const authRequest = req as AuthenticatedRequest;
  const user = authRequest.auth ? await findUserById(authRequest.auth.userId) : undefined;

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json({ user: serializeUser(user) });
});

export default router;