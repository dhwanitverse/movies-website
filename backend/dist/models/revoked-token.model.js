"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RevokedTokenModel = void 0;
const mongoose_1 = require("mongoose");
const revokedTokenSchema = new mongoose_1.Schema({
    tokenId: { type: String, required: true, unique: true, index: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
}, { timestamps: true });
exports.RevokedTokenModel = (0, mongoose_1.model)("RevokedToken", revokedTokenSchema);
