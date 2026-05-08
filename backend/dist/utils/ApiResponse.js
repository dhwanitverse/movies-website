"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiSuccess = apiSuccess;
function apiSuccess(data, message = "ok") {
    return { success: true, message, data };
}
