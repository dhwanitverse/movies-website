import { Router, type Request, type Response } from "express";
import bcrypt from "bcrypt";
import { body } from "express-validator";
import { Types } from "mongoose";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../../config/jwt";
import { env } from "../../config/env";
import { requireAuth } from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { UserModel } from "../../models/user.model";
import { ApiError } from "../../utils/ApiError";
import { apiSuccess } from "../../utils/ApiResponse";
import { hashToken, randomToken } from "../../utils/tokens";
import { PasswordResetTokenModel } from "../../models/password-reset-token.model";
import { RevokedTokenModel } from "../../models/revoked-token.model";
import { ProfileModel } from "../../models/profile.model";

const authRouter = Router();

const cookieOptions = {
  httpOnly: true,
  sameSite: "strict" as const,
  secure: env.COOKIE_SECURE,
  path: "/",
};

function accessExpiryDate(): Date {
  return new Date(Date.now() + 15 * 60 * 1000);
}

function refreshExpiryDate(): Date {
  return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
}

authRouter.post(
  "/register",
  [body("email").isEmail(), body("password").isLength({ min: 8 })],
  validateRequest,
  async (req: Request, res: Response) => {
    const email = String(req.body.email).toLowerCase();
    const password = String(req.body.password);

    const exists = await UserModel.exists({ email });
    if (exists) {
      throw new ApiError(409, "Email already in use");
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await UserModel.create({
      email,
      password: passwordHash,
      role: "user",
      isActive: true,
      emailVerified: false,
    });

    await ProfileModel.create({
      userId: user._id,
      name: "Default",
      isKids: false,
      maturityRating: "all",
      language: "en",
    });

    res.status(201).json(apiSuccess({ userId: user._id }, "Account created"));
  }
);

authRouter.post(
  "/login",
  [body("email").isEmail(), body("password").isString()],
  validateRequest,
  async (req: Request, res: Response) => {
    const email = String(req.body.email).toLowerCase();
    const password = String(req.body.password);

    // Auto-provision demo account for testing
    if (email === "user@demo.com" && password === "user1234") {
      const exists = await UserModel.exists({ email });
      if (!exists) {
        const passwordHash = await bcrypt.hash(password, 12);
        const demoUser = await UserModel.create({
          email,
          password: passwordHash,
          role: "user",
          isActive: true,
          emailVerified: true,
        });
        await ProfileModel.create({
          userId: demoUser._id,
          name: "Demo Viewer",
          isKids: false,
          maturityRating: "all",
          language: "en",
        });
      }
    }

    const user = await UserModel.findOne({ email }).select("+password +refreshToken");
    if (!user) throw new ApiError(401, "Invalid credentials");

    if (user.lockUntil && user.lockUntil.getTime() > Date.now()) {
      throw new ApiError(423, "Account locked due to failed attempts");
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      const attempts = user.failedLoginAttempts + 1;
      user.failedLoginAttempts = attempts;
      if (attempts >= 5) {
        user.lockUntil = new Date(Date.now() + 30 * 60 * 1000);
      }
      await user.save();
      throw new ApiError(401, "Invalid credentials");
    }

    user.failedLoginAttempts = 0;
    user.lockUntil = undefined;

    const tokenId = new Types.ObjectId().toString();
    const payload = { sub: user._id.toString(), role: user.role, email: user.email, tokenId };
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);
    user.refreshToken = hashToken(refreshToken);
    await user.save();

    res.cookie("accessToken", accessToken, { ...cookieOptions, expires: accessExpiryDate() });
    res.cookie("refreshToken", refreshToken, { ...cookieOptions, expires: refreshExpiryDate() });
    res.json(apiSuccess({ userId: user._id }, "Login successful"));
  }
);

authRouter.post("/logout", requireAuth, async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, "Not authenticated");
  await UserModel.updateOne({ _id: req.user.id }, { $unset: { refreshToken: 1 } });
  await RevokedTokenModel.create({ tokenId: req.user.tokenId, expiresAt: accessExpiryDate() });
  res.clearCookie("accessToken", { path: "/" });
  res.clearCookie("refreshToken", { path: "/" });
  res.json(apiSuccess({}, "Logged out"));
});

authRouter.post("/refresh", async (req: Request, res: Response) => {
  const refreshToken = req.cookies?.refreshToken as string | undefined;
  if (!refreshToken) throw new ApiError(401, "Missing refresh token");

  const payload = verifyRefreshToken(refreshToken);
  const user = await UserModel.findById(payload.sub).select("+refreshToken");
  if (!user || !user.refreshToken) throw new ApiError(401, "Invalid refresh token");
  if (user.refreshToken !== hashToken(refreshToken)) throw new ApiError(401, "Refresh token revoked");

  const tokenId = new Types.ObjectId().toString();
  const nextPayload = { sub: user._id.toString(), role: user.role, email: user.email, tokenId };
  const nextAccessToken = signAccessToken(nextPayload);
  const nextRefreshToken = signRefreshToken(nextPayload);
  user.refreshToken = hashToken(nextRefreshToken);
  await user.save();

  res.cookie("accessToken", nextAccessToken, { ...cookieOptions, expires: accessExpiryDate() });
  res.cookie("refreshToken", nextRefreshToken, { ...cookieOptions, expires: refreshExpiryDate() });
  res.json(apiSuccess({}, "Token refreshed"));
});

authRouter.post("/forgot-password", [body("email").isEmail()], validateRequest, async (req: Request, res: Response) => {
  const email = String(req.body.email).toLowerCase();
  const user = await UserModel.findOne({ email });
  if (!user) {
    res.json(apiSuccess({}, "If the email exists, a reset link has been sent"));
    return;
  }

  const raw = randomToken();
  const tokenHash = hashToken(raw);
  const expiresAt = new Date(Date.now() + env.RESET_PASSWORD_TOKEN_TTL_MINUTES * 60 * 1000);

  await PasswordResetTokenModel.create({
    userId: user._id,
    tokenHash,
    expiresAt,
  });

  // Production: send via email service provider.
  res.json(apiSuccess({ resetToken: raw }, "Reset token created"));
});

authRouter.put(
  "/reset-password",
  [body("token").isString(), body("password").isLength({ min: 8 })],
  validateRequest,
  async (req: Request, res: Response) => {
    const token = String(req.body.token);
    const password = String(req.body.password);
    const tokenHash = hashToken(token);

    const reset = await PasswordResetTokenModel.findOne({
      tokenHash,
      expiresAt: { $gt: new Date() },
    });
    if (!reset) throw new ApiError(400, "Invalid or expired reset token");

    const passwordHash = await bcrypt.hash(password, 12);
    await UserModel.updateOne({ _id: reset.userId }, { $set: { password: passwordHash }, $unset: { refreshToken: 1 } });
    await PasswordResetTokenModel.deleteOne({ _id: reset._id });
    res.json(apiSuccess({}, "Password reset successful"));
  }
);

export { authRouter };

