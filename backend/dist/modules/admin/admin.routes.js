"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminRouter = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const movie_model_1 = require("../../models/movie.model");
const user_model_1 = require("../../models/user.model");
const category_model_1 = require("../../models/category.model");
const ApiResponse_1 = require("../../utils/ApiResponse");
const ApiError_1 = require("../../utils/ApiError");
const cloudinary_1 = require("../../config/cloudinary");
const adminRouter = (0, express_1.Router)();
exports.adminRouter = adminRouter;
adminRouter.use(auth_middleware_1.requireAuth, auth_middleware_1.requireAdmin);
adminRouter.get("/stats", async (_req, res) => {
    const [users, movies] = await Promise.all([user_model_1.UserModel.countDocuments(), movie_model_1.MovieModel.countDocuments()]);
    res.json((0, ApiResponse_1.apiSuccess)({ users, movies }));
});
adminRouter.get("/movies", async (_req, res) => {
    const movies = await movie_model_1.MovieModel.find().sort({ createdAt: -1 });
    res.json((0, ApiResponse_1.apiSuccess)(movies));
});
adminRouter.post("/movies", [(0, express_validator_1.body)("title").isString(), (0, express_validator_1.body)("slug").isString(), (0, express_validator_1.body)("description").isString(), (0, express_validator_1.body)("type").isIn(["movie", "show"])], validate_middleware_1.validateRequest, async (req, res) => {
    const movie = await movie_model_1.MovieModel.create(req.body);
    res.status(201).json((0, ApiResponse_1.apiSuccess)(movie, "Movie created"));
});
adminRouter.put("/movies/:id", [(0, express_validator_1.param)("id").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    const movie = await movie_model_1.MovieModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!movie)
        throw new ApiError_1.ApiError(404, "Movie not found");
    res.json((0, ApiResponse_1.apiSuccess)(movie, "Movie updated"));
});
adminRouter.delete("/movies/:id", [(0, express_validator_1.param)("id").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    await movie_model_1.MovieModel.findByIdAndDelete(req.params.id);
    res.json((0, ApiResponse_1.apiSuccess)({}, "Movie deleted"));
});
adminRouter.get("/users", async (_req, res) => {
    const users = await user_model_1.UserModel.find().sort({ createdAt: -1 }).limit(100);
    res.json((0, ApiResponse_1.apiSuccess)(users));
});
adminRouter.put("/users/:id/suspend", [(0, express_validator_1.param)("id").isMongoId(), (0, express_validator_1.body)("isActive").isBoolean()], validate_middleware_1.validateRequest, async (req, res) => {
    const user = await user_model_1.UserModel.findByIdAndUpdate(req.params.id, { isActive: req.body.isActive }, { new: true });
    if (!user)
        throw new ApiError_1.ApiError(404, "User not found");
    res.json((0, ApiResponse_1.apiSuccess)(user, "User updated"));
});
adminRouter.get("/categories", async (_req, res) => {
    const categories = await category_model_1.CategoryModel.find().sort({ order: 1 });
    res.json((0, ApiResponse_1.apiSuccess)(categories));
});
adminRouter.post("/upload/signature", async (_req, res) => {
    const timestamp = Math.round(Date.now() / 1000);
    const signature = cloudinary_1.cloudinary.utils.api_sign_request({ timestamp }, process.env.CLOUDINARY_API_SECRET ?? "");
    res.json((0, ApiResponse_1.apiSuccess)({
        cloudName: process.env.CLOUDINARY_CLOUD_NAME ?? "",
        apiKey: process.env.CLOUDINARY_API_KEY ?? "",
        timestamp,
        signature,
    }));
});
adminRouter.get("/analytics", async (_req, res) => {
    const signups = await user_model_1.UserModel.aggregate([
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
        { $limit: 30 },
    ]);
    const topContent = await movie_model_1.MovieModel.find().sort({ viewCount: -1 }).limit(10).select("title viewCount");
    res.json((0, ApiResponse_1.apiSuccess)({ signups, topContent }));
});
