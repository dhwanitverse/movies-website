import { Router, type Request, type Response } from "express";
import { body, param } from "express-validator";
import { requireAdmin, requireAuth } from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { MovieModel } from "../../models/movie.model";
import { UserModel } from "../../models/user.model";
import { CategoryModel } from "../../models/category.model";
import { apiSuccess } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";
import { cloudinary } from "../../config/cloudinary";

const adminRouter = Router();
adminRouter.use(requireAuth, requireAdmin);

adminRouter.get("/stats", async (_req, res) => {
  const [users, movies] = await Promise.all([UserModel.countDocuments(), MovieModel.countDocuments()]);
  res.json(apiSuccess({ users, movies }));
});

adminRouter.get("/movies", async (_req, res) => {
  const movies = await MovieModel.find().sort({ createdAt: -1 });
  res.json(apiSuccess(movies));
});

adminRouter.post(
  "/movies",
  [body("title").isString(), body("slug").isString(), body("description").isString(), body("type").isIn(["movie", "show"])],
  validateRequest,
  async (req: Request, res: Response) => {
    const movie = await MovieModel.create(req.body);
    res.status(201).json(apiSuccess(movie, "Movie created"));
  }
);

adminRouter.put("/movies/:id", [param("id").isMongoId()], validateRequest, async (req: Request, res: Response) => {
  const movie = await MovieModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!movie) throw new ApiError(404, "Movie not found");
  res.json(apiSuccess(movie, "Movie updated"));
});

adminRouter.delete("/movies/:id", [param("id").isMongoId()], validateRequest, async (req: Request, res: Response) => {
  await MovieModel.findByIdAndDelete(req.params.id);
  res.json(apiSuccess({}, "Movie deleted"));
});

adminRouter.get("/users", async (_req, res) => {
  const users = await UserModel.find().sort({ createdAt: -1 }).limit(100);
  res.json(apiSuccess(users));
});

adminRouter.put(
  "/users/:id/suspend",
  [param("id").isMongoId(), body("isActive").isBoolean()],
  validateRequest,
  async (req: Request, res: Response) => {
  const user = await UserModel.findByIdAndUpdate(req.params.id, { isActive: req.body.isActive }, { new: true });
  if (!user) throw new ApiError(404, "User not found");
  res.json(apiSuccess(user, "User updated"));
  }
);

adminRouter.get("/categories", async (_req, res) => {
  const categories = await CategoryModel.find().sort({ order: 1 });
  res.json(apiSuccess(categories));
});

adminRouter.post("/upload/signature", async (_req, res) => {
  const timestamp = Math.round(Date.now() / 1000);
  const signature = cloudinary.utils.api_sign_request({ timestamp }, process.env.CLOUDINARY_API_SECRET ?? "");
  res.json(
    apiSuccess({
      cloudName: process.env.CLOUDINARY_CLOUD_NAME ?? "",
      apiKey: process.env.CLOUDINARY_API_KEY ?? "",
      timestamp,
      signature,
    })
  );
});

adminRouter.get("/analytics", async (_req, res) => {
  const signups = await UserModel.aggregate([
    { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
    { $limit: 30 },
  ]);
  const topContent = await MovieModel.find().sort({ viewCount: -1 }).limit(10).select("title viewCount");
  res.json(apiSuccess({ signups, topContent }));
});

export { adminRouter };

