"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.profilesRouter = void 0;
const express_1 = require("express");
const bcrypt_1 = __importDefault(require("bcrypt"));
const express_validator_1 = require("express-validator");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const profile_model_1 = require("../../models/profile.model");
const ApiResponse_1 = require("../../utils/ApiResponse");
const ApiError_1 = require("../../utils/ApiError");
const profilesRouter = (0, express_1.Router)();
exports.profilesRouter = profilesRouter;
profilesRouter.use(auth_middleware_1.requireAuth);
profilesRouter.get("/", async (req, res) => {
    const profiles = await profile_model_1.ProfileModel.find({ userId: req.user.id }).sort({ createdAt: 1 });
    res.json((0, ApiResponse_1.apiSuccess)(profiles));
});
profilesRouter.post("/", [(0, express_validator_1.body)("name").isString().isLength({ min: 1, max: 20 }), (0, express_validator_1.body)("isKids").optional().isBoolean()], validate_middleware_1.validateRequest, async (req, res) => {
    const count = await profile_model_1.ProfileModel.countDocuments({ userId: req.user.id });
    if (count >= 5)
        throw new ApiError_1.ApiError(400, "Max 5 profiles allowed");
    const pin = typeof req.body.pin === "string" && req.body.pin.length > 0 ? await bcrypt_1.default.hash(req.body.pin, 10) : undefined;
    const profile = await profile_model_1.ProfileModel.create({
        userId: req.user.id,
        name: req.body.name,
        avatar: req.body.avatar,
        isKids: Boolean(req.body.isKids),
        pin,
        maturityRating: req.body.maturityRating ?? "all",
        language: req.body.language ?? "en",
    });
    res.status(201).json((0, ApiResponse_1.apiSuccess)(profile, "Profile created"));
});
profilesRouter.put("/:id", [(0, express_validator_1.param)("id").isMongoId(), (0, express_validator_1.body)("name").optional().isString().isLength({ min: 1, max: 20 })], validate_middleware_1.validateRequest, async (req, res) => {
    const updates = {};
    if (typeof req.body.name === "string")
        updates.name = req.body.name;
    if (typeof req.body.avatar === "string")
        updates.avatar = req.body.avatar;
    if (typeof req.body.isKids === "boolean")
        updates.isKids = req.body.isKids;
    if (typeof req.body.language === "string")
        updates.language = req.body.language;
    if (typeof req.body.maturityRating === "string")
        updates.maturityRating = req.body.maturityRating;
    if (typeof req.body.pin === "string")
        updates.pin = req.body.pin.length > 0 ? await bcrypt_1.default.hash(req.body.pin, 10) : undefined;
    const profile = await profile_model_1.ProfileModel.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, updates, { new: true });
    if (!profile)
        throw new ApiError_1.ApiError(404, "Profile not found");
    res.json((0, ApiResponse_1.apiSuccess)(profile, "Profile updated"));
});
profilesRouter.delete("/:id", [(0, express_validator_1.param)("id").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    const count = await profile_model_1.ProfileModel.countDocuments({ userId: req.user.id });
    if (count <= 1)
        throw new ApiError_1.ApiError(400, "Cannot delete last profile");
    const result = await profile_model_1.ProfileModel.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!result)
        throw new ApiError_1.ApiError(404, "Profile not found");
    res.json((0, ApiResponse_1.apiSuccess)({}, "Profile deleted"));
});
