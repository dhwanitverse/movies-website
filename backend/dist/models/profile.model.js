"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileModel = void 0;
const mongoose_1 = require("mongoose");
const profileSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, maxlength: 20 },
    avatar: { type: String },
    isKids: { type: Boolean, default: false, required: true },
    pin: { type: String, select: false },
    maturityRating: { type: String, enum: ["all", "teen", "mature"], default: "all", required: true },
    language: { type: String, default: "en" },
}, { timestamps: true });
exports.ProfileModel = (0, mongoose_1.model)("Profile", profileSchema);
