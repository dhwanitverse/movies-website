"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moviesRouter = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const movie_model_1 = require("../../models/movie.model");
const category_model_1 = require("../../models/category.model");
const ApiResponse_1 = require("../../utils/ApiResponse");
const ApiError_1 = require("../../utils/ApiError");
const moviesRouter = (0, express_1.Router)();
exports.moviesRouter = moviesRouter;
moviesRouter.use(auth_middleware_1.requireAuth);
moviesRouter.get("/", [(0, express_validator_1.query)("category").optional().isString(), (0, express_validator_1.query)("genre").optional().isString()], validate_middleware_1.validateRequest, async (req, res) => {
    const filter = { isPublished: true };
    const categorySlug = typeof req.query.category === "string" ? req.query.category : undefined;
    const genreSlug = typeof req.query.genre === "string" ? req.query.genre : undefined;
    const slug = categorySlug ?? genreSlug;
    if (slug) {
        const category = await category_model_1.CategoryModel.findOne({ slug });
        if (category)
            filter.genres = category._id;
    }
    const movies = await movie_model_1.MovieModel.find(filter).sort({ createdAt: -1 }).limit(60);
    res.json((0, ApiResponse_1.apiSuccess)(movies));
});
moviesRouter.get("/featured", async (_req, res) => {
    const movies = await movie_model_1.MovieModel.find({ isPublished: true, featured: true }).sort({ featuredOrder: 1 }).limit(10);
    res.json((0, ApiResponse_1.apiSuccess)(movies));
});
moviesRouter.get("/trending", async (_req, res) => {
    const movies = await movie_model_1.MovieModel.find({ isPublished: true }).sort({ viewCount: -1 }).limit(20);
    res.json((0, ApiResponse_1.apiSuccess)(movies));
});
moviesRouter.get("/:id", [(0, express_validator_1.param)("id").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    const movie = await movie_model_1.MovieModel.findById(req.params.id);
    if (!movie)
        throw new ApiError_1.ApiError(404, "Movie not found");
    res.json((0, ApiResponse_1.apiSuccess)(movie));
});
moviesRouter.get("/:id/related", [(0, express_validator_1.param)("id").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    const movie = await movie_model_1.MovieModel.findById(req.params.id);
    if (!movie)
        throw new ApiError_1.ApiError(404, "Movie not found");
    const related = await movie_model_1.MovieModel.find({
        _id: { $ne: movie._id },
        isPublished: true,
        genres: { $in: movie.genres },
    })
        .limit(12)
        .sort({ viewCount: -1 });
    res.json((0, ApiResponse_1.apiSuccess)(related));
});
moviesRouter.get("/:id/stream-url", [(0, express_validator_1.param)("id").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    const movie = await movie_model_1.MovieModel.findById(req.params.id);
    if (!movie)
        throw new ApiError_1.ApiError(404, "Movie not found");
    res.json((0, ApiResponse_1.apiSuccess)({ src: movie.videoUrl }));
});
