"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoriesRouter = void 0;
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const validate_middleware_1 = require("../../middleware/validate.middleware");
const category_model_1 = require("../../models/category.model");
const ApiResponse_1 = require("../../utils/ApiResponse");
const ApiError_1 = require("../../utils/ApiError");
const categoriesRouter = (0, express_1.Router)();
exports.categoriesRouter = categoriesRouter;
categoriesRouter.get("/", auth_middleware_1.requireAuth, async (_req, res) => {
    const categories = await category_model_1.CategoryModel.find({ isActive: true }).sort({ order: 1, name: 1 });
    res.json((0, ApiResponse_1.apiSuccess)(categories));
});
categoriesRouter.post("/", auth_middleware_1.requireAuth, auth_middleware_1.requireAdmin, [(0, express_validator_1.body)("name").isString(), (0, express_validator_1.body)("slug").isString()], validate_middleware_1.validateRequest, async (req, res) => {
    const category = await category_model_1.CategoryModel.create(req.body);
    res.status(201).json((0, ApiResponse_1.apiSuccess)(category, "Category created"));
});
categoriesRouter.put("/:id", auth_middleware_1.requireAuth, auth_middleware_1.requireAdmin, [(0, express_validator_1.param)("id").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    const category = await category_model_1.CategoryModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category)
        throw new ApiError_1.ApiError(404, "Category not found");
    res.json((0, ApiResponse_1.apiSuccess)(category, "Category updated"));
});
categoriesRouter.delete("/:id", auth_middleware_1.requireAuth, auth_middleware_1.requireAdmin, [(0, express_validator_1.param)("id").isMongoId()], validate_middleware_1.validateRequest, async (req, res) => {
    await category_model_1.CategoryModel.findByIdAndDelete(req.params.id);
    res.json((0, ApiResponse_1.apiSuccess)({}, "Category deleted"));
});
