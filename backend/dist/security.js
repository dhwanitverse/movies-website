"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.COOKIE_NAMES = void 0;
exports.signAccessToken = signAccessToken;
exports.signRefreshToken = signRefreshToken;
exports.verifyAccessToken = verifyAccessToken;
exports.verifyRefreshToken = verifyRefreshToken;
exports.setAuthCookies = setAuthCookies;
exports.clearAuthCookies = clearAuthCookies;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
function getAccessSecret() {
    return process.env.JWT_ACCESS_SECRET || "dev_access_secret_change_me";
}
function getRefreshSecret() {
    return process.env.JWT_REFRESH_SECRET || "dev_refresh_secret_change_me";
}
function isProd() {
    return process.env.NODE_ENV === "production";
}
const cookieOptions = {
    httpOnly: true,
    sameSite: "strict",
    secure: isProd(),
    path: "/",
};
exports.COOKIE_NAMES = {
    access: "accessToken",
    refresh: "refreshToken",
};
function signAccessToken(user) {
    // 15 minutes
    return jsonwebtoken_1.default.sign({ sub: user.userId, role: user.role, email: user.email }, getAccessSecret(), { algorithm: "HS256", expiresIn: "15m" });
}
function signRefreshToken(user) {
    // 7 days
    return jsonwebtoken_1.default.sign({ sub: user.userId }, getRefreshSecret(), {
        algorithm: "HS256",
        expiresIn: "7d",
    });
}
function verifyAccessToken(token) {
    const decoded = jsonwebtoken_1.default.verify(token, getAccessSecret());
    if (typeof decoded !== "object" || !decoded || !("sub" in decoded)) {
        throw new Error("Invalid token payload");
    }
    const payload = decoded;
    return {
        userId: String(payload.sub),
        role: (payload.role === "admin" ? "admin" : "user"),
        email: String(payload.email || ""),
    };
}
function verifyRefreshToken(token) {
    const decoded = jsonwebtoken_1.default.verify(token, getRefreshSecret());
    if (typeof decoded !== "object" || !decoded || !("sub" in decoded)) {
        throw new Error("Invalid token payload");
    }
    const payload = decoded;
    return { userId: String(payload.sub) };
}
function setAuthCookies(res, accessToken, refreshToken) {
    res.cookie(exports.COOKIE_NAMES.access, accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
    res.cookie(exports.COOKIE_NAMES.refresh, refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
}
function clearAuthCookies(res) {
    res.clearCookie(exports.COOKIE_NAMES.access, { path: "/" });
    res.clearCookie(exports.COOKIE_NAMES.refresh, { path: "/" });
}
