import { Router, type Request, type Response } from "express";
import { body, param } from "express-validator";
import { requireAdmin, requireAuth } from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { CategoryModel } from "../../models/category.model";
import { apiSuccess } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";

const categoriesRouter = Router();

categoriesRouter.get("/", requireAuth, async (_req, res) => {
  const categories = await CategoryModel.find({ isActive: true }).sort({ order: 1, name: 1 });
  res.json(apiSuccess(categories));
});

categoriesRouter.post(
  "/",
  requireAuth,
  requireAdmin,
  [body("name").isString(), body("slug").isString()],
  validateRequest,
  async (req: Request, res: Response) => {
    const category = await CategoryModel.create(req.body);
    res.status(201).json(apiSuccess(category, "Category created"));
  }
);

categoriesRouter.put(
  "/:id",
  requireAuth,
  requireAdmin,
  [param("id").isMongoId()],
  validateRequest,
  async (req: Request, res: Response) => {
    const category = await CategoryModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) throw new ApiError(404, "Category not found");
    res.json(apiSuccess(category, "Category updated"));
  }
);

categoriesRouter.delete(
  "/:id",
  requireAuth,
  requireAdmin,
  [param("id").isMongoId()],
  validateRequest,
  async (req: Request, res: Response) => {
    await CategoryModel.findByIdAndDelete(req.params.id);
    res.json(apiSuccess({}, "Category deleted"));
  }
);

export { categoriesRouter };

