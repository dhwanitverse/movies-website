"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.historyRouter = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const mongoose_1 = require("mongoose");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const watch_history_model_1 = require("../../models/watch-history.model");
const ApiResponse_1 = require("../../utils/ApiResponse");
const ApiError_1 = require("../../utils/ApiError");
const historyRouter = (0, express_1.Router)();
exports.historyRouter = historyRouter;
historyRouter.use(auth_middleware_1.requireAuth);
function profileIdFromReq(profileId) {
    if (typeof profileId !== "string" || !mongoose_1.Types.ObjectId.isValid(profileId)) {
        throw new ApiError_1.ApiError(400, "Missing valid x-profile-id header");
    }
    return new mongoose_1.Types.ObjectId(profileId);
}
historyRouter.get("/", async (req, res) => {
    const profileId = profileIdFromReq(req.header("x-profile-id"));
    const items = await watch_history_model_1.WatchHistoryModel.find({ profileId }).populate("movieId").sort({ watchedAt: -1 }).limit(60);
    const data = items.map((item) => ({
        movie: item.movieId,
        progress: item.progress,
        duration: item.duration,
        completed: item.completed,
        watchedAt: item.watchedAt,
    }));
    res.json((0, ApiResponse_1.apiSuccess)(data));
});
historyRouter.patch("/:movieId", [(0, express_validator_1.param)("movieId").isMongoId(), (0, express_validator_1.body)("progress").isNumeric(), (0, express_validator_1.body)("duration").isNumeric()], validate_middleware_1.validateRequest, async (req, res) => {
    const profileId = profileIdFromReq(req.header("x-profile-id"));
    const progress = Number(req.body.progress);
    const duration = Number(req.body.duration);
    const completed = duration > 0 ? progress / duration >= 0.9 : false;
    await watch_history_model_1.WatchHistoryModel.updateOne({ profileId, movieId: req.params.movieId, episodeId: null }, {
        $set: {
            profileId,
            movieId: req.params.movieId,
            episodeId: null,
            progress,
            duration,
            completed,
            watchedAt: new Date(),
        },
    }, { upsert: true });
    res.json((0, ApiResponse_1.apiSuccess)({}, "History updated"));
});
