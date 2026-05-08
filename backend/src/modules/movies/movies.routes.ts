import { Router, type Request, type Response } from "express";
import { query, param } from "express-validator";
import { requireAuth } from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { MovieModel } from "../../models/movie.model";
import { CategoryModel } from "../../models/category.model";
import { apiSuccess } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";

const moviesRouter = Router();
moviesRouter.use(requireAuth);

moviesRouter.get(
  "/",
  [query("category").optional().isString(), query("genre").optional().isString()],
  validateRequest,
  async (req: Request, res: Response) => {
    const filter: Record<string, unknown> = { isPublished: true };

    const categorySlug = typeof req.query.category === "string" ? req.query.category : undefined;
    const genreSlug = typeof req.query.genre === "string" ? req.query.genre : undefined;
    const slug = categorySlug ?? genreSlug;
    if (slug) {
      const category = await CategoryModel.findOne({ slug });
      if (category) filter.genres = category._id;
    }

    const movies = await MovieModel.find(filter).sort({ createdAt: -1 }).limit(60);
    res.json(apiSuccess(movies));
  }
);

moviesRouter.get("/featured", async (_req, res) => {
  const movies = await MovieModel.find({ isPublished: true, featured: true }).sort({ featuredOrder: 1 }).limit(10);
  res.json(apiSuccess(movies));
});

moviesRouter.get("/trending", async (_req, res) => {
  const movies = await MovieModel.find({ isPublished: true }).sort({ viewCount: -1 }).limit(20);
  res.json(apiSuccess(movies));
});

moviesRouter.get("/:id", [param("id").isMongoId()], validateRequest, async (req: Request, res: Response) => {
  const movie = await MovieModel.findById(req.params.id);
  if (!movie) throw new ApiError(404, "Movie not found");
  res.json(apiSuccess(movie));
});

moviesRouter.get("/:id/related", [param("id").isMongoId()], validateRequest, async (req: Request, res: Response) => {
  const movie = await MovieModel.findById(req.params.id);
  if (!movie) throw new ApiError(404, "Movie not found");
  const related = await MovieModel.find({
    _id: { $ne: movie._id },
    isPublished: true,
    genres: { $in: movie.genres },
  })
    .limit(12)
    .sort({ viewCount: -1 });
  res.json(apiSuccess(related));
});

moviesRouter.get("/:id/stream-url", [param("id").isMongoId()], validateRequest, async (req: Request, res: Response) => {
  const movie = await MovieModel.findById(req.params.id);
  if (!movie) throw new ApiError(404, "Movie not found");
  res.json(apiSuccess({ src: movie.videoUrl }));
});

export { moviesRouter };

