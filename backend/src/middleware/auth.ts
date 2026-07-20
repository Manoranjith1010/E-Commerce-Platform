import type { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../lib/auth.js";

export type AuthenticatedRequest = Request & {
  auth?: {
    userId: string;
    email: string;
    role: string;
  };
};

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing bearer token" });
    return;
  }

  const token = authorizationHeader.slice(7);

  try {
    const decoded = verifyAccessToken(token);
    req.auth = {
      userId: decoded.sub,
      email: decoded.email,
      role: decoded.role,
    };
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}