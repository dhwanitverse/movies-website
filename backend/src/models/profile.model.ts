import { Schema, model, type InferSchemaType, Types } from "mongoose";

const profileSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, maxlength: 20 },
    avatar: { type: String },
    isKids: { type: Boolean, default: false, required: true },
    pin: { type: String, select: false },
    maturityRating: { type: String, enum: ["all", "teen", "mature"], default: "all", required: true },
    language: { type: String, default: "en" },
  },
  { timestamps: true }
);

export type ProfileDocument = InferSchemaType<typeof profileSchema>;
export const ProfileModel = model("Profile", profileSchema);

