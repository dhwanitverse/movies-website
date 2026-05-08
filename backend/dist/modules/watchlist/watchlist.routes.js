"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.watchlistRouter = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const mongoose_1 = require("mongoose");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const watchlist_model_1 = require("../../models/watchlist.model");
const ApiResponse_1 = require("../../utils/ApiResponse");
const ApiError_1 = require("../../utils/ApiError");
const watchlistRouter = (0, express_1.Router)();
exports.watchlistRouter = watchlistRouter;
watchlistRouter.use(auth_middleware_1.requireAuth);
function profileIdFromReq(profileId) {
    if (typeof profileId !== "string" || !mongoose_1.Types.ObjectId.isValid(profileId)) {
        throw new ApiError_1.ApiError(400, "Missing valid x-profile-id header");
    }
    return new mongoose_1.Types.ObjectId(profileId);
}
watchlistRouter.get("/", async (req, res) => {
    const profileId = profileIdFromReq(req.header("x-profile-id"));
    const items = await watchlist_model_1.WatchlistModel.find({ profileId }).populate("movieId").sort({ addedAt: -1 });
    const movies = items.map((item) => item.movieId);
    res.json((0, ApiResponse_1.apiSuccess)(movies));
});
watchlistRouter.post("/:movieId", [(0, express_validator_1.param)("movieId").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    const profileId = profileIdFromReq(req.header("x-profile-id"));
    await watchlist_model_1.WatchlistModel.updateOne({ profileId, movieId: req.params.movieId }, { $setOnInsert: { profileId, movieId: req.params.movieId, addedAt: new Date() } }, { upsert: true });
    res.status(201).json((0, ApiResponse_1.apiSuccess)({}, "Added to watchlist"));
});
watchlistRouter.delete("/:movieId", [(0, express_validator_1.param)("movieId").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    const profileId = profileIdFromReq(req.header("x-profile-id"));
    await watchlist_model_1.WatchlistModel.deleteOne({ profileId, movieId: req.params.movieId });
    res.json((0, ApiResponse_1.apiSuccess)({}, "Removed from watchlist"));
});
