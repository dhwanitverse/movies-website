"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EpisodeModel = void 0;
const mongoose_1 = require("mongoose");
const episodeSchema = new mongoose_1.Schema({
    showId: { type: mongoose_1.Types.ObjectId, ref: "Movie", required: true, index: true },
    season: { type: Number, required: true },
    episode: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String },
    duration: { type: Number, required: true },
    thumbnailUrl: { type: String },
    videoUrl: { type: String, required: true },
    introStart: { type: Number },
    introEnd: { type: Number },
    airDate: { type: Date },
}, { timestamps: true });
episodeSchema.index({ showId: 1, season: 1, episode: 1 }, { unique: true });
exports.EpisodeModel = (0, mongoose_1.model)("Episode", episodeSchema);
