import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "./auth.js";

export type AuthedRequest = Request & { user?: { id: string; email: string } };

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const header = req.header("authorization");
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing Bearer token" });
  }
  const token = header.slice("Bearer ".length);
  try {
    const claims = verifyAccessToken(token);
    req.user = { id: claims.sub, email: claims.email };
    next();
  } catch {
    return res.status(401).json({ error: "Invalid/expired token" });
  }
}
