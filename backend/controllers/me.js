const bcrypt = require("bcrypt");
const Token = require("../models/Token_model");
const User = require("../models/User_model");

exports.getUsername = async (req, res) => {
  try {
    // Adaptez req.user._id si votre middleware utilise req.user.userId
    const userId = req.auth._id || req.auth.userId;
    const user = await User.findById(userId).select("username role");

    if (!user) {
      return res.status(404).json({ error: "Utilisateur introuvable." });
    }

    return res.status(200).json({
      id: userId,
      username: user.username,
      role: user.role,
    });
  } catch (error) {
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

// 1. Modifier l'adresse e-mail (PATCH /api/me/email)
exports.updateMyEmail = async (req, res) => {
  try {
    const userId = req.user._id || req.user.userId;
    const newEmail = req.body.newEmail?.trim().toLowerCase();
    const currentPassword = req.body.currentPassword;

    if (!newEmail || !newEmail.includes("@")) {
      return res
        .status(400)
        .json({ error: "Nouvelle adresse e-mail invalide." });
    }
    if (!currentPassword) {
      return res.status(400).json({ error: "Mot de passe actuel requis." });
    }

    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ error: "Utilisateur introuvable." });

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Mot de passe actuel incorrect." });
    }

    const emailTaken = await User.findOne({
      email: newEmail,
      _id: { $ne: user._id },
    });
    if (emailTaken) {
      return res
        .status(400)
        .json({ error: "Cette adresse e-mail est déjà utilisée." });
    }

    user.email = newEmail;
    await user.save();

    return res
      .status(200)
      .json({ message: "Adresse e-mail mise à jour.", email: user.email });
  } catch (error) {
    console.error("Erreur updateMyEmail :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

// 2. Modifier le mot de passe (PATCH /api/me/password)
exports.updateMyPassword = async (req, res) => {
  try {
    const userId = req.user._id || req.user.userId;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword || newPassword.length < 8) {
      return res.status(400).json({
        error: "Le nouveau mot de passe doit contenir au moins 8 caractères.",
      });
    }

    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ error: "Utilisateur introuvable." });

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Mot de passe actuel incorrect." });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    return res
      .status(200)
      .json({ message: "Mot de passe modifié avec succès." });
  } catch (error) {
    console.error("Erreur updateMyPassword :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

// 3. Supprimer définitivement son propre compte (DELETE /api/me)
exports.deleteMyAccount = async (req, res) => {
  try {
    const userId = req.user._id || req.user.userId;
    const { currentPassword } = req.body;

    if (!currentPassword) {
      return res
        .status(400)
        .json({ error: "Mot de passe requis pour confirmer la suppression." });
    }

    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ error: "Utilisateur introuvable." });

    // Sécurité : empêche un admin de supprimer son compte par erreur depuis cette route
    if (user.role === "admin") {
      return res.status(403).json({
        error:
          "Un compte administrateur ne peut pas être supprimé depuis cet espace.",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Mot de passe incorrect." });
    }

    await Token.deleteMany({ userId: user._id });
    await User.deleteOne({ _id: user._id });

    return res
      .status(200)
      .json({ message: "Votre compte a été définitivement supprimé." });
  } catch (error) {
    console.error("Erreur deleteMyAccount :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};
