"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signAccessToken = signAccessToken;
exports.signRefreshToken = signRefreshToken;
exports.verifyAccessToken = verifyAccessToken;
exports.verifyRefreshToken = verifyRefreshToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("./env");
function signAccessToken(payload) {
    const options = {
        algorithm: "RS256",
        expiresIn: env_1.env.ACCESS_TOKEN_TTL,
    };
    return jsonwebtoken_1.default.sign(payload, normalizeKey(env_1.env.JWT_ACCESS_PRIVATE_KEY), options);
}
function signRefreshToken(payload) {
    const options = {
        algorithm: "RS256",
        expiresIn: env_1.env.REFRESH_TOKEN_TTL,
    };
    return jsonwebtoken_1.default.sign(payload, normalizeKey(env_1.env.JWT_REFRESH_PRIVATE_KEY), options);
}
function verifyAccessToken(token) {
    return jsonwebtoken_1.default.verify(token, normalizeKey(env_1.env.JWT_ACCESS_PUBLIC_KEY), {
        algorithms: ["RS256"],
    });
}
function verifyRefreshToken(token) {
    return jsonwebtoken_1.default.verify(token, normalizeKey(env_1.env.JWT_REFRESH_PUBLIC_KEY), {
        algorithms: ["RS256"],
    });
}
function normalizeKey(value) {
    return value.includes("\\n") ? value.replace(/\\n/g, "\n") : value;
}
