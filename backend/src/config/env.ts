import dotenv from "dotenv";

dotenv.config();

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 5000),
  MONGODB_URI: required("MONGODB_URI", "mongodb://127.0.0.1:27017/streamvault"),
  CORS_ORIGIN: required("CORS_ORIGIN", "http://localhost:3000"),
  JWT_ACCESS_PRIVATE_KEY: required("JWT_ACCESS_PRIVATE_KEY", "dev_private"),
  JWT_ACCESS_PUBLIC_KEY: required("JWT_ACCESS_PUBLIC_KEY", "dev_public"),
  JWT_REFRESH_PRIVATE_KEY: required("JWT_REFRESH_PRIVATE_KEY", "dev_private"),
  JWT_REFRESH_PUBLIC_KEY: required("JWT_REFRESH_PUBLIC_KEY", "dev_public"),
  ACCESS_TOKEN_TTL: process.env.ACCESS_TOKEN_TTL ?? "15m",
  REFRESH_TOKEN_TTL: process.env.REFRESH_TOKEN_TTL ?? "7d",
  COOKIE_SECURE: process.env.COOKIE_SECURE === "true",
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME ?? "",
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY ?? "",
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET ?? "",
  RESET_PASSWORD_TOKEN_TTL_MINUTES: Number(process.env.RESET_PASSWORD_TOKEN_TTL_MINUTES ?? 30),
};

