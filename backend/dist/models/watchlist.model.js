"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WatchlistModel = void 0;
const mongoose_1 = require("mongoose");
const watchlistSchema = new mongoose_1.Schema({
    profileId: { type: mongoose_1.Types.ObjectId, ref: "Profile", required: true, index: true },
    movieId: { type: mongoose_1.Types.ObjectId, ref: "Movie", required: true },
    addedAt: { type: Date, default: Date.now, index: true },
}, { timestamps: true });
watchlistSchema.index({ profileId: 1, movieId: 1 }, { unique: true });
exports.WatchlistModel = (0, mongoose_1.model)("Watchlist", watchlistSchema);
