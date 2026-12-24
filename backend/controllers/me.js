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
