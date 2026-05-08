import { Schema, model, Types } from "mongoose";

const passwordResetTokenSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true, index: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
  },
  { timestamps: true }
);

export const PasswordResetTokenModel = model("PasswordResetToken", passwordResetTokenSchema);

