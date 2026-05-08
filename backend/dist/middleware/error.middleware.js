"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = notFoundHandler;
exports.errorHandler = errorHandler;
const ApiError_1 = require("../utils/ApiError");
function notFoundHandler(_req, res) {
    res.status(404).json({ success: false, message: "Route not found" });
}
function errorHandler(error, _req, res, _next) {
    if (error instanceof ApiError_1.ApiError) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
            details: error.details,
        });
        return;
    }
    res.status(500).json({
        success: false,
        message: "Internal server error",
    });
}
