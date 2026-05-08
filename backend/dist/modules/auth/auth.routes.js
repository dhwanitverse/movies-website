"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const bcrypt_1 = __importDefault(require("bcrypt"));
const express_validator_1 = require("express-validator");
const mongoose_1 = require("mongoose");
const jwt_1 = require("../../config/jwt");
const env_1 = require("../../config/env");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const user_model_1 = require("../../models/user.model");
const ApiError_1 = require("../../utils/ApiError");
const ApiResponse_1 = require("../../utils/ApiResponse");
const tokens_1 = require("../../utils/tokens");
const password_reset_token_model_1 = require("../../models/password-reset-token.model");
const revoked_token_model_1 = require("../../models/revoked-token.model");
const profile_model_1 = require("../../models/profile.model");
const authRouter = (0, express_1.Router)();
exports.authRouter = authRouter;
const cookieOptions = {
    httpOnly: true,
    sameSite: "strict",
    secure: env_1.env.COOKIE_SECURE,
    path: "/",
};
function accessExpiryDate() {
    return new Date(Date.now() + 15 * 60 * 1000);
}
function refreshExpiryDate() {
    return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
}
authRouter.post("/register", [(0, express_validator_1.body)("email").isEmail(), (0, express_validator_1.body)("password").isLength({ min: 8 })], validate_middleware_1.validateRequest, async (req, res) => {
    const email = String(req.body.email).toLowerCase();
    const password = String(req.body.password);
    const exists = await user_model_1.UserModel.exists({ email });
    if (exists) {
        throw new ApiError_1.ApiError(409, "Email already in use");
    }
    const passwordHash = await bcrypt_1.default.hash(password, 12);
    const user = await user_model_1.UserModel.create({
        email,
        password: passwordHash,
        role: "user",
        isActive: true,
        emailVerified: false,
    });
    await profile_model_1.ProfileModel.create({
        userId: user._id,
        name: "Default",
        isKids: false,
        maturityRating: "all",
        language: "en",
    });
    res.status(201).json((0, ApiResponse_1.apiSuccess)({ userId: user._id }, "Account created"));
});
authRouter.post("/login", [(0, express_validator_1.body)("email").isEmail(), (0, express_validator_1.body)("password").isString()], validate_middleware_1.validateRequest, async (req, res) => {
    const email = String(req.body.email).toLowerCase();
    const password = String(req.body.password);
    const user = await user_model_1.UserModel.findOne({ email }).select("+password +refreshToken");
    if (!user)
        throw new ApiError_1.ApiError(401, "Invalid credentials");
    if (user.lockUntil && user.lockUntil.getTime() > Date.now()) {
        throw new ApiError_1.ApiError(423, "Account locked due to failed attempts");
    }
    const ok = await bcrypt_1.default.compare(password, user.password);
    if (!ok) {
        const attempts = user.failedLoginAttempts + 1;
        user.failedLoginAttempts = attempts;
        if (attempts >= 5) {
            user.lockUntil = new Date(Date.now() + 30 * 60 * 1000);
        }
        await user.save();
        throw new ApiError_1.ApiError(401, "Invalid credentials");
    }
    user.failedLoginAttempts = 0;
    user.lockUntil = undefined;
    const tokenId = new mongoose_1.Types.ObjectId().toString();
    const payload = { sub: user._id.toString(), role: user.role, email: user.email, tokenId };
    const accessToken = (0, jwt_1.signAccessToken)(payload);
    const refreshToken = (0, jwt_1.signRefreshToken)(payload);
    user.refreshToken = (0, tokens_1.hashToken)(refreshToken);
    await user.save();
    res.cookie("accessToken", accessToken, { ...cookieOptions, expires: accessExpiryDate() });
    res.cookie("refreshToken", refreshToken, { ...cookieOptions, expires: refreshExpiryDate() });
    res.json((0, ApiResponse_1.apiSuccess)({ userId: user._id }, "Login successful"));
});
authRouter.post("/logout", auth_middleware_1.requireAuth, async (req, res) => {
    if (!req.user)
        throw new ApiError_1.ApiError(401, "Not authenticated");
    await user_model_1.UserModel.updateOne({ _id: req.user.id }, { $unset: { refreshToken: 1 } });
    await revoked_token_model_1.RevokedTokenModel.create({ tokenId: req.user.tokenId, expiresAt: accessExpiryDate() });
    res.clearCookie("accessToken", { path: "/" });
    res.clearCookie("refreshToken", { path: "/" });
    res.json((0, ApiResponse_1.apiSuccess)({}, "Logged out"));
});
authRouter.post("/refresh", async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken)
        throw new ApiError_1.ApiError(401, "Missing refresh token");
    const payload = (0, jwt_1.verifyRefreshToken)(refreshToken);
    const user = await user_model_1.UserModel.findById(payload.sub).select("+refreshToken");
    if (!user || !user.refreshToken)
        throw new ApiError_1.ApiError(401, "Invalid refresh token");
    if (user.refreshToken !== (0, tokens_1.hashToken)(refreshToken))
        throw new ApiError_1.ApiError(401, "Refresh token revoked");
    const tokenId = new mongoose_1.Types.ObjectId().toString();
    const nextPayload = { sub: user._id.toString(), role: user.role, email: user.email, tokenId };
    const nextAccessToken = (0, jwt_1.signAccessToken)(nextPayload);
    const nextRefreshToken = (0, jwt_1.signRefreshToken)(nextPayload);
    user.refreshToken = (0, tokens_1.hashToken)(nextRefreshToken);
    await user.save();
    res.cookie("accessToken", nextAccessToken, { ...cookieOptions, expires: accessExpiryDate() });
    res.cookie("refreshToken", nextRefreshToken, { ...cookieOptions, expires: refreshExpiryDate() });
    res.json((0, ApiResponse_1.apiSuccess)({}, "Token refreshed"));
});
authRouter.post("/forgot-password", [(0, express_validator_1.body)("email").isEmail()], validate_middleware_1.validateRequest, async (req, res) => {
    const email = String(req.body.email).toLowerCase();
    const user = await user_model_1.UserModel.findOne({ email });
    if (!user) {
        res.json((0, ApiResponse_1.apiSuccess)({}, "If the email exists, a reset link has been sent"));
        return;
    }
    const raw = (0, tokens_1.randomToken)();
    const tokenHash = (0, tokens_1.hashToken)(raw);
    const expiresAt = new Date(Date.now() + env_1.env.RESET_PASSWORD_TOKEN_TTL_MINUTES * 60 * 1000);
    await password_reset_token_model_1.PasswordResetTokenModel.create({
        userId: user._id,
        tokenHash,
        expiresAt,
    });
    // Production: send via email service provider.
    res.json((0, ApiResponse_1.apiSuccess)({ resetToken: raw }, "Reset token created"));
});
authRouter.put("/reset-password", [(0, express_validator_1.body)("token").isString(), (0, express_validator_1.body)("password").isLength({ min: 8 })], validate_middleware_1.validateRequest, async (req, res) => {
    const token = String(req.body.token);
    const password = String(req.body.password);
    const tokenHash = (0, tokens_1.hashToken)(token);
    const reset = await password_reset_token_model_1.PasswordResetTokenModel.findOne({
        tokenHash,
        expiresAt: { $gt: new Date() },
    });
    if (!reset)
        throw new ApiError_1.ApiError(400, "Invalid or expired reset token");
    const passwordHash = await bcrypt_1.default.hash(password, 12);
    await user_model_1.UserModel.updateOne({ _id: reset.userId }, { $set: { password: passwordHash }, $unset: { refreshToken: 1 } });
    await password_reset_token_model_1.PasswordResetTokenModel.deleteOne({ _id: reset._id });
    res.json((0, ApiResponse_1.apiSuccess)({}, "Password reset successful"));
});
