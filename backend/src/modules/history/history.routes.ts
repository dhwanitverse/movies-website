import { Router, type Request, type Response } from "express";
import { body, param } from "express-validator";
import { Types } from "mongoose";
import { requireAuth } from "../../middleware/auth.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { WatchHistoryModel } from "../../models/watch-history.model";
import { apiSuccess } from "../../utils/ApiResponse";
import { ApiError } from "../../utils/ApiError";

const historyRouter = Router();
historyRouter.use(requireAuth);

function profileIdFromReq(profileId: unknown): Types.ObjectId {
  if (typeof profileId !== "string" || !Types.ObjectId.isValid(profileId)) {
    throw new ApiError(400, "Missing valid x-profile-id header");
  }
  return new Types.ObjectId(profileId);
}

historyRouter.get("/", async (req, res) => {
  const profileId = profileIdFromReq(req.header("x-profile-id"));
  const items = await WatchHistoryModel.find({ profileId }).populate("movieId").sort({ watchedAt: -1 }).limit(60);
  const data = items.map((item) => ({
    movie: item.movieId,
    progress: item.progress,
    duration: item.duration,
    completed: item.completed,
    watchedAt: item.watchedAt,
  }));
  res.json(apiSuccess(data));
});

historyRouter.patch(
  "/:movieId",
  [param("movieId").isMongoId(), body("progress").isNumeric(), body("duration").isNumeric()],
  validateRequest,
  async (req: Request, res: Response) => {
    const profileId = profileIdFromReq(req.header("x-profile-id"));
    const progress = Number(req.body.progress);
    const duration = Number(req.body.duration);
    const completed = duration > 0 ? progress / duration >= 0.9 : false;

    await WatchHistoryModel.updateOne(
      { profileId, movieId: req.params.movieId, episodeId: null },
      {
        $set: {
          profileId,
          movieId: req.params.movieId,
          episodeId: null,
          progress,
          duration,
          completed,
          watchedAt: new Date(),
        },
      },
      { upsert: true }
    );

    res.json(apiSuccess({}, "History updated"));
  }
);

export { historyRouter };

