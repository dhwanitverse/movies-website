import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "./env";

export type JwtPayload = {
  sub: string;
  role: "user" | "admin";
  email: string;
  tokenId: string;
};

export function signAccessToken(payload: JwtPayload): string {
  const options: SignOptions = {
    algorithm: "RS256",
    expiresIn: env.ACCESS_TOKEN_TTL as SignOptions["expiresIn"],
  };
  return jwt.sign(payload, normalizeKey(env.JWT_ACCESS_PRIVATE_KEY), options);
}

export function signRefreshToken(payload: JwtPayload): string {
  const options: SignOptions = {
    algorithm: "RS256",
    expiresIn: env.REFRESH_TOKEN_TTL as SignOptions["expiresIn"],
  };
  return jwt.sign(payload, normalizeKey(env.JWT_REFRESH_PRIVATE_KEY), options);
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, normalizeKey(env.JWT_ACCESS_PUBLIC_KEY), {
    algorithms: ["RS256"],
  }) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, normalizeKey(env.JWT_REFRESH_PUBLIC_KEY), {
    algorithms: ["RS256"],
  }) as JwtPayload;
}

function normalizeKey(value: string): string {
  return value.includes("\\n") ? value.replace(/\\n/g, "\n") : value;
}

