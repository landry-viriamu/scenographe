const Token = require("../models/Token_model");

// Fonction interne générique
async function saveToken(userId, tokenHash, type, expiresAt) {
  if (!userId || !tokenHash || !type || !expiresAt) {
    throw new Error(
      `Paramètres manquants pour enregistrer le token (${type}).`,
    );
  }

  await Token.deleteMany({ userId, type });

  return Token.create({
    userId,
    tokenHash,
    type,
    expiresAt,
  });
}

function findValidToken(tokenHash, type) {
  if (!tokenHash) return null;

  return Token.findOne({
    tokenHash,
    type,
    expiresAt: { $gt: new Date() },
  });
}

// Consomme le jeton en une seule opération atomique (évite la double utilisation)
function consumeValidToken(tokenHash, type) {
  if (!tokenHash) return null;

  return Token.findOneAndDelete({
    tokenHash,
    type,
    expiresAt: { $gt: new Date() },
  });
}

async function hasRecentVerificationToken(userId, cooldownMs = 60 * 1000) {
  const totalDurationMs = 24 * 60 * 60 * 1000;
  const threshold = new Date(Date.now() + totalDurationMs - cooldownMs);
  const recent = await Token.findOne({
    userId,
    type: "verify",
    expiresAt: { $gt: threshold },
  });
  return Boolean(recent);
}

// --- Exports publics (compatibles avec vos appels existants) ---

function saveVerificationToken(userId, tokenHash, expiresAt) {
  return saveToken(userId, tokenHash, "verify", expiresAt);
}

function saveResetToken(userId, tokenHash, expiresAt) {
  return saveToken(userId, tokenHash, "reset", expiresAt);
}

function findValidVerificationToken(tokenHash) {
  return findValidToken(tokenHash, "verify");
}

function findValidResetToken(tokenHash) {
  return findValidToken(tokenHash, "reset");
}

function deleteVerificationToken(tokenId) {
  return Token.findByIdAndDelete(tokenId);
}

function deleteResetToken(tokenId) {
  return Token.findByIdAndDelete(tokenId);
}

function consumeVerificationToken(tokenHash) {
  return consumeValidToken(tokenHash, "verify");
}

function consumeResetToken(tokenHash) {
  return consumeValidToken(tokenHash, "reset");
}

module.exports = {
  saveVerificationToken,
  saveResetToken,
  findValidVerificationToken,
  findValidResetToken,
  deleteVerificationToken,
  deleteResetToken,
  consumeVerificationToken,
  consumeResetToken,
  hasRecentVerificationToken,
};
