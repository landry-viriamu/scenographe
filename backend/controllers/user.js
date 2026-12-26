const crypto = require("crypto");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendVerificationEmail } = require("../middleware/mailer");
const { sendInviteEmail } = require("../middleware/mailer");
const tokenService = require("../services/tokenService");
const Token = require("../models/Token_model");
const User = require("../models/User_model");

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("La variable JWT_SECRET est manquante dans le fichier .env");
}

exports.signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ error: "Nom d'utilisateur, email et mot de passe requis." });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hash,
      role: "viewer",
      isVerified: false,
      expireAt: new Date(Date.now() + 72 * 60 * 60 * 1000),
    });

    await user.save();

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await tokenService.saveVerificationToken(user._id, tokenHash, expiresAt);

    try {
      await sendVerificationEmail(user.email, rawToken);
    } catch (err) {
      console.error("Erreur SMTP inscription :", err);
    }

    return res.status(201).json({
      message: "Utilisateur créé. Vérifiez votre boîte mail.",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ error: "Cet utilisateur ou cet email existe déjà." });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    return res
      .status(500)
      .json({ error: "Erreur serveur lors de l'inscription." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Nom d'utilisateur et mot de passe requis." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "Identifiants invalides." });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: "Identifiants invalides." });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        error:
          "Veuillez vérifier votre adresse e-mail avant de vous connecter.",
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        username: user.username,
        role: user.role,
      },
      JWT_SECRET,
      {
        algorithm: "HS256",
        expiresIn: "12h",
      },
    );

    return res.status(200).json({
      userId: user._id,
      token,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: "Erreur serveur lors de la connexion." });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, "username").sort({ username: 1 });

    return res.status(200).json(users);
  } catch (error) {
    console.error("Erreur getAllUsers :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

// A. Envoyer une invitation par e-mail
exports.sendInvite = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "Adresse e-mail invalide." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ error: "Un compte existe déjà avec cette adresse." });
    }

    // Supprime d'éventuelles anciennes invitations pour cet e-mail
    await Token.deleteMany({ email, type: "invite" });

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");

    await Token.create({
      email,
      tokenHash,
      type: "invite",
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // 48 heures
    });

    await sendInviteEmail(email, rawToken);

    return res.status(200).json({ message: `Invitation envoyée à ${email}.` });
  } catch (error) {
    console.error("Erreur sendInvite :", error);
    return res.status(500).json({ error: "Erreur serveur lors de l'envoi." });
  }
};

// B. Finaliser l'inscription grâce au jeton reçu dans l'URL
exports.signupWithInvite = async (req, res) => {
  try {
    const { token, username, password } = req.body;

    if (!token || typeof token !== "string") {
      return res.status(400).json({ error: "Jeton d'invitation manquant." });
    }
    if (!username || username.trim().length < 2) {
      return res.status(400).json({ error: "Nom d'utilisateur invalide." });
    }
    if (!password || password.length < 8) {
      return res
        .status(400)
        .json({ error: "Mot de passe trop court (8 caractères min)." });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const inviteRecord = await Token.findOne({
      tokenHash,
      type: "invite",
      expiresAt: { $gt: new Date() },
    });

    if (!inviteRecord) {
      return res
        .status(400)
        .json({ error: "Lien d'invitation invalide ou expiré." });
    }

    const existingUser = await User.findOne({ email: inviteRecord.email });
    if (existingUser) {
      await Token.deleteOne({ _id: inviteRecord._id });
      return res.status(400).json({ error: "Ce compte existe déjà." });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    await User.create({
      username: username.trim(),
      email: inviteRecord.email, // L'e-mail est tiré du jeton (impossible à falsifier)
      password: hashedPassword,
      isVerified: true, // Déjà validé puisqu'il a reçu le mail d'invitation
    });

    await Token.deleteOne({ _id: inviteRecord._id });

    return res.status(201).json({ message: "Compte créé avec succès !" });
  } catch (error) {
    console.error("Erreur signupWithInvite :", error);
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

// GET /api/users/admin-list
exports.getAdminUsersList = async (req, res) => {
  try {
    const users = await User.find({}, "username email role").sort({
      username: 1,
    });
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ error: "Erreur serveur." });
  }
};

// PATCH /api/users/:id/role
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!["viewer", "editor"].includes(role)) {
      return res
        .status(400)
        .json({ error: "Rôle invalide (viewer ou editor uniquement)." });
    }

    const targetUser = await User.findById(req.params.id);
    if (!targetUser) {
      return res.status(404).json({ error: "Utilisateur introuvable." });
    }
    if (targetUser.role === "admin") {
      return res
        .status(403)
        .json({ error: "Impossible de modifier le rôle d'un administrateur." });
    }

    targetUser.role = role;
    await targetUser.save();

    return res
      .status(200)
      .json({ message: `Rôle mis à jour (${role}).`, role: targetUser.role });
  } catch (error) {
    return res.status(500).json({ error: "Erreur serveur." });
  }
};
