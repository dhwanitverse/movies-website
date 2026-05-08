import { Schema, model, type InferSchemaType, Types } from "mongoose";

const watchlistSchema = new Schema(
  {
    profileId: { type: Types.ObjectId, ref: "Profile", required: true, index: true },
    movieId: { type: Types.ObjectId, ref: "Movie", required: true },
    addedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

watchlistSchema.index({ profileId: 1, movieId: 1 }, { unique: true });

export type WatchlistDocument = InferSchemaType<typeof watchlistSchema>;
export const WatchlistModel = model("Watchlist", watchlistSchema);

