const rateLimit = require("express-rate-limit");

// Protection brute-force sur la connexion (ex: 10 tentatives toutes les 15 min)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skipSuccessfulRequests: true, // Ne pénalise pas les connexions réussies
  message: {
    error: "Trop de tentatives de connexion. Réessayez dans 15 minutes.",
  },
});

// Protection anti-spam SMTP sur inscription, reset mot de passe et renvoi de mail
const emailActionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "Trop de demandes effectuées. Veuillez patienter 15 minutes.",
  },
});

// Protection générale sur la validation de jetons (verify-email / verify-reset-token)
const tokenCheckLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "Trop de vérifications de jetons. Réessayez plus tard.",
  },
});

module.exports = {
  loginLimiter,
  emailActionLimiter,
  tokenCheckLimiter,
};
