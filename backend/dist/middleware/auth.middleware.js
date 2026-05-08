"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
exports.requireAdmin = requireAdmin;
const jwt_1 = require("../config/jwt");
const ApiError_1 = require("../utils/ApiError");
const revoked_token_model_1 = require("../models/revoked-token.model");
async function requireAuth(req, _res, next) {
    const token = req.cookies?.accessToken;
    if (!token) {
        throw new ApiError_1.ApiError(401, "Not authenticated");
    }
    const payload = (0, jwt_1.verifyAccessToken)(token);
    const revoked = await revoked_token_model_1.RevokedTokenModel.exists({ tokenId: payload.tokenId });
    if (revoked) {
        throw new ApiError_1.ApiError(401, "Token revoked");
    }
    req.user = {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
        tokenId: payload.tokenId,
    };
    next();
}
function requireAdmin(req, _res, next) {
    if (!req.user || req.user.role !== "admin") {
        throw new ApiError_1.ApiError(403, "Admin only");
    }
    next();
}
