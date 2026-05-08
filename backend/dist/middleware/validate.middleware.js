"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = validateRequest;
const express_validator_1 = require("express-validator");
const ApiError_1 = require("../utils/ApiError");
function validateRequest(req, _res, next) {
    const result = (0, express_validator_1.validationResult)(req);
    if (!result.isEmpty()) {
        throw new ApiError_1.ApiError(422, "Validation failed", result.array());
    }
    next();
}
