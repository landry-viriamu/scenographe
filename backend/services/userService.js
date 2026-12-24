const bcrypt = require("bcrypt");
const User = require("../models/User_model");

const SALT_ROUNDS = 10;

async function markUserAsVerified(userId) {
  if (!userId) {
    throw new Error("userId manquant pour valider le compte.");
  }

  return User.findByIdAndUpdate(
    userId,
    {
      $set: { isVerified: true },
      $unset: { expireAt: 1 }, // Empêche la suppression automatique via TTL
    },
    { new: true },
  );
}

async function findUserByEmail(email) {
  if (typeof email !== "string" || !email.trim()) {
    return null;
  }

  return User.findOne({ email: email.trim().toLowerCase() });
}

async function updateUserPassword(userId, newPlainPassword) {
  if (!userId || typeof newPlainPassword !== "string" || !newPlainPassword) {
    throw new Error(
      "Paramètres invalides pour la mise à jour du mot de passe.",
    );
  }

  const hashedPassword = await bcrypt.hash(newPlainPassword, SALT_ROUNDS);

  return User.findByIdAndUpdate(
    userId,
    { $set: { password: hashedPassword } },
    { new: true },
  );
}

module.exports = {
  markUserAsVerified,
  findUserByEmail,
  updateUserPassword,
};
