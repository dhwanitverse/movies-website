"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersRouter = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const user_model_1 = require("../../models/user.model");
const profile_model_1 = require("../../models/profile.model");
const ApiResponse_1 = require("../../utils/ApiResponse");
const ApiError_1 = require("../../utils/ApiError");
const usersRouter = (0, express_1.Router)();
exports.usersRouter = usersRouter;
usersRouter.get("/me", auth_middleware_1.requireAuth, async (req, res) => {
    if (!req.user)
        throw new ApiError_1.ApiError(401, "Not authenticated");
    const user = await user_model_1.UserModel.findById(req.user.id);
    if (!user)
        throw new ApiError_1.ApiError(404, "User not found");
    const profiles = await profile_model_1.ProfileModel.find({ userId: user._id }).sort({ createdAt: 1 });
    res.json((0, ApiResponse_1.apiSuccess)({
        id: user._id,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        profiles,
    }));
});
usersRouter.put("/me", auth_middleware_1.requireAuth, [(0, express_validator_1.body)("email").optional().isEmail()], validate_middleware_1.validateRequest, async (req, res) => {
    if (!req.user)
        throw new ApiError_1.ApiError(401, "Not authenticated");
    const updates = {};
    if (typeof req.body.email === "string") {
        updates.email = req.body.email.toLowerCase();
    }
    const user = await user_model_1.UserModel.findByIdAndUpdate(req.user.id, updates, { new: true });
    if (!user)
        throw new ApiError_1.ApiError(404, "User not found");
    res.json((0, ApiResponse_1.apiSuccess)(user, "User updated"));
});
usersRouter.delete("/me", auth_middleware_1.requireAuth, async (req, res) => {
    if (!req.user)
        throw new ApiError_1.ApiError(401, "Not authenticated");
    await profile_model_1.ProfileModel.deleteMany({ userId: req.user.id });
    await user_model_1.UserModel.findByIdAndDelete(req.user.id);
    res.clearCookie("accessToken", { path: "/" });
    res.clearCookie("refreshToken", { path: "/" });
    res.json((0, ApiResponse_1.apiSuccess)({}, "Account deleted"));
});
