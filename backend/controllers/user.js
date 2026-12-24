const crypto = require("crypto");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendVerificationEmail } = require("../middleware/mailer");
const tokenService = require("../services/tokenService");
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
