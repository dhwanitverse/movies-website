import { Schema, model, type InferSchemaType, Types } from "mongoose";

const watchHistorySchema = new Schema(
  {
    profileId: { type: Types.ObjectId, ref: "Profile", required: true, index: true },
    movieId: { type: Types.ObjectId, ref: "Movie", required: true },
    episodeId: { type: Types.ObjectId, ref: "Episode" },
    progress: { type: Number, required: true },
    duration: { type: Number, required: true },
    completed: { type: Boolean, default: false },
    watchedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

watchHistorySchema.index({ profileId: 1, movieId: 1, episodeId: 1 }, { unique: true });

export type WatchHistoryDocument = InferSchemaType<typeof watchHistorySchema>;
export const WatchHistoryModel = model("WatchHistory", watchHistorySchema);

