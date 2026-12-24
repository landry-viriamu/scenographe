const crypto = require("crypto");
const {
  sendPasswordResetEmail,
  sendVerificationEmail,
} = require("../middleware/mailer");
const tokenService = require("../services/tokenService");
const userService = require("../services/userService");

const GENERIC_SUCCESS_MESSAGE =
  "Si un compte correspond à cette adresse, un e-mail a été envoyé.";

exports.passwordReset = async (req, res) => {
  try {
    const { email } = req.body;
    if (typeof email !== "string" || !email.includes("@")) {
      return res.status(400).json({ error: "Adresse courriel invalide." });
    }

    const user = await userService.findUserByEmail(email.trim().toLowerCase());

    if (user) {
      const rawToken = crypto.randomBytes(32).toString("hex");
      const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

      await tokenService.saveResetToken(user._id, tokenHash, expiresAt);

      try {
        await sendPasswordResetEmail(user.email, rawToken);
      } catch (err) {
        console.error("Erreur SMTP reset :", err);
      }
    }

    // Toujours en dehors du if(user) pour éviter le timeout et la fuite d'information
    return res.status(200).json({ message: GENERIC_SUCCESS_MESSAGE });
  } catch (error) {
    console.error("Erreur passwordReset :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

exports.verifyResetToken = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (typeof token !== "string" || token.length === 0) {
      return res.status(400).json({ error: "Jeton manquant." });
    }
    if (typeof newPassword !== "string" || newPassword.length < 8) {
      return res.status(400).json({
        error: "Le nouveau mot de passe doit contenir au moins 8 caractères.",
      });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    // Consomme et supprime le jeton en une seule étape atomique
    const record = await tokenService.consumeResetToken(tokenHash);

    if (!record) {
      return res.status(400).json({ error: "Lien invalide ou expiré." });
    }

    await userService.updateUserPassword(record.userId, newPassword);

    return res
      .status(200)
      .json({ message: "Mot de passe mis à jour avec succès." });
  } catch (error) {
    console.error("Erreur verifyResetToken :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const rawToken = req.body.token;
    if (typeof rawToken !== "string" || rawToken.length === 0) {
      return res.status(400).json({ error: "Jeton manquant." });
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const record = await tokenService.consumeVerificationToken(tokenHash);

    if (!record) {
      return res.status(400).json({ error: "Lien invalide ou expiré." });
    }

    await userService.markUserAsVerified(record.userId);

    return res.status(200).json({
      message:
        "Adresse e-mail confirmée. Félicitations ! Vous pouvez désormais vous connecter.",
    });
  } catch (error) {
    console.error("Erreur verifyEmail :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

exports.resendVerificationEmail = async (req, res) => {
  try {
    const { email } = req.body;
    if (typeof email !== "string" || !email.includes("@")) {
      return res.status(400).json({ error: "Adresse e-mail invalide." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await userService.findUserByEmail(normalizedEmail);

    if (existingUser && !existingUser.isVerified) {
      // Déplacez la requête Token dans tokenService pour garder le contrôleur propre
      const isRecent = await tokenService.hasRecentVerificationToken(
        existingUser._id,
        60 * 1000,
      );

      if (isRecent) {
        return res.status(429).json({
          error:
            "Un e-mail vient déjà d'être envoyé. Patientez 1 minute avant de réessayer.",
        });
      }

      const rawToken = crypto.randomBytes(32).toString("hex");
      const tokenHash = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

      await tokenService.saveVerificationToken(
        existingUser._id,
        tokenHash,
        expiresAt,
      );

      try {
        await sendVerificationEmail(existingUser.email, rawToken);
      } catch (err) {
        console.error("Erreur SMTP renvoi confirmation :", err);
      }
    }

    // Réponse uniforme (ne révèle pas si l'e-mail existe ou est déjà vérifié)
    return res.status(200).json({ message: GENERIC_SUCCESS_MESSAGE });
  } catch (error) {
    console.error("Erreur resendVerificationEmail :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};
