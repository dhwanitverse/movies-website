"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WatchHistoryModel = void 0;
const mongoose_1 = require("mongoose");
const watchHistorySchema = new mongoose_1.Schema({
    profileId: { type: mongoose_1.Types.ObjectId, ref: "Profile", required: true, index: true },
    movieId: { type: mongoose_1.Types.ObjectId, ref: "Movie", required: true },
    episodeId: { type: mongoose_1.Types.ObjectId, ref: "Episode" },
    progress: { type: Number, required: true },
    duration: { type: Number, required: true },
    completed: { type: Boolean, default: false },
    watchedAt: { type: Date, default: Date.now, index: true },
}, { timestamps: true });
watchHistorySchema.index({ profileId: 1, movieId: 1, episodeId: 1 }, { unique: true });
exports.WatchHistoryModel = (0, mongoose_1.model)("WatchHistory", watchHistorySchema);
