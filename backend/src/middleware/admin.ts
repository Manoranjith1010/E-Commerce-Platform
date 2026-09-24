import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "./auth.js";

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (req.auth?.role !== "admin") {
    res.status(403).json({ error: "Administrator access required" });
    return;
  }
  next();
}
