import { Schema, model, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user", required: true },
    isActive: { type: Boolean, default: true, required: true },
    subscription: {
      plan: { type: String },
      status: { type: String },
      startDate: { type: Date },
      endDate: { type: Date },
    },
    emailVerified: { type: Boolean, default: false, required: true },
    refreshToken: { type: String, select: false },
    failedLoginAttempts: { type: Number, default: 0, required: true },
    lockUntil: { type: Date },
  },
  { timestamps: true }
);

userSchema.index({ createdAt: -1 });
userSchema.index({ role: 1, isActive: 1 });

export type UserDocument = InferSchemaType<typeof userSchema> & { _id: Schema.Types.ObjectId };
export const UserModel = model("User", userSchema);

