import type { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../config/jwt";
import { ApiError } from "../utils/ApiError";
import { RevokedTokenModel } from "../models/revoked-token.model";

type AuthUser = {
  id: string;
  email: string;
  role: "user" | "admin";
  tokenId: string;
};

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export async function requireAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const token = req.cookies?.accessToken as string | undefined;
  if (!token) {
    throw new ApiError(401, "Not authenticated");
  }

  const payload = verifyAccessToken(token);
  const revoked = await RevokedTokenModel.exists({ tokenId: payload.tokenId });
  if (revoked) {
    throw new ApiError(401, "Token revoked");
  }

  req.user = {
    id: payload.sub,
    email: payload.email,
    role: payload.role,
    tokenId: payload.tokenId,
  };
  next();
}

export function requireAdmin(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user || req.user.role !== "admin") {
    throw new ApiError(403, "Admin only");
  }
  next();
}

