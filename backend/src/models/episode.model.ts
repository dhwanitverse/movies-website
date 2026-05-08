import { Schema, model, type InferSchemaType, Types } from "mongoose";

const episodeSchema = new Schema(
  {
    showId: { type: Types.ObjectId, ref: "Movie", required: true, index: true },
    season: { type: Number, required: true },
    episode: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String },
    duration: { type: Number, required: true },
    thumbnailUrl: { type: String },
    videoUrl: { type: String, required: true },
    introStart: { type: Number },
    introEnd: { type: Number },
    airDate: { type: Date },
  },
  { timestamps: true }
);

episodeSchema.index({ showId: 1, season: 1, episode: 1 }, { unique: true });

export type EpisodeDocument = InferSchemaType<typeof episodeSchema>;
export const EpisodeModel = model("Episode", episodeSchema);

