const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      enum: ["verify", "reset", "invite"],
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      expires: 0, // Supprime automatiquement le document dès que expiresAt est dépassé
    },
  },
  { timestamps: true },
);

// Accélère les recherches et suppressions par utilisateur et type de jeton
tokenSchema.index({ userId: 1, type: 1 });

module.exports = mongoose.model("Token", tokenSchema);
