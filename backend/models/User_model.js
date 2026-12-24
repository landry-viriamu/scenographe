const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["viewer", "editor", "admin"],
      default: "viewer",
      required: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
      required: true,
    },
    expireAt: {
      type: Date,
      default: () => new Date(Date.now() + 72 * 60 * 60 * 1000),
    },
  },
  { timestamps: true },
);

// Supprime automatiquement uniquement les comptes non vérifiés à la date expireAt
userSchema.index(
  { expireAt: 1 },
  {
    expireAfterSeconds: 0,
    partialFilterExpression: { isVerified: false },
  },
);

module.exports = mongoose.model("User", userSchema);
