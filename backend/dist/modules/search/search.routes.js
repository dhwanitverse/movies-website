"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchRouter = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const movie_model_1 = require("../../models/movie.model");
const ApiResponse_1 = require("../../utils/ApiResponse");
const searchRouter = (0, express_1.Router)();
exports.searchRouter = searchRouter;
searchRouter.use(auth_middleware_1.requireAuth);
searchRouter.get("/", [(0, express_validator_1.query)("q").isString()], validate_middleware_1.validateRequest, async (req, res) => {
    const q = String(req.query.q).trim();
    if (!q) {
        res.json((0, ApiResponse_1.apiSuccess)({ movies: [], shows: [] }));
        return;
    }
    const results = await movie_model_1.MovieModel.find({
        isPublished: true,
        $text: { $search: q },
    })
        .select({ score: { $meta: "textScore" } })
        .sort({ score: { $meta: "textScore" } })
        .limit(50);
    const movies = results.filter((item) => item.type === "movie");
    const shows = results.filter((item) => item.type === "show");
    res.json((0, ApiResponse_1.apiSuccess)({ movies, shows }));
});
