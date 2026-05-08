"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovieModel = void 0;
const mongoose_1 = require("mongoose");
const castSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    role: { type: String },
    photoUrl: { type: String },
}, { _id: false });
const movieSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true, maxlength: 1000 },
    type: { type: String, enum: ["movie", "show"], required: true },
    genres: [{ type: mongoose_1.Types.ObjectId, ref: "Category", required: true, index: true }],
    cast: [castSchema],
    director: { type: String },
    releaseYear: { type: Number, required: true },
    duration: { type: Number },
    rating: { type: String, enum: ["G", "PG", "PG-13", "R", "TV-MA"], required: true },
    thumbnailUrl: { type: String, required: true },
    posterUrl: { type: String, required: true },
    bannerUrl: { type: String },
    trailerUrl: { type: String },
    videoUrl: { type: String, required: true },
    viewCount: { type: Number, default: 0, required: true, index: true },
    featured: { type: Boolean, default: false, required: true },
    featuredOrder: { type: Number },
    isPublished: { type: Boolean, default: false, required: true },
    language: { type: String },
    imdbRating: { type: Number },
}, { timestamps: true });
movieSchema.index({ isPublished: 1, featured: 1 });
movieSchema.index({ title: "text", description: "text", "cast.name": "text" });
exports.MovieModel = (0, mongoose_1.model)("Movie", movieSchema);
