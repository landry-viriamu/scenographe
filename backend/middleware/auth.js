const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("La variable JWT_SECRET est manquante dans le fichier .env");
}

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ error: "Authentification requise (en-tête Bearer manquant)." });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ error: "Jeton d'authentification manquant." });
    }

    const decodedToken = jwt.verify(token, JWT_SECRET, {
      algorithms: ["HS256"],
    });

    req.auth = {
      userId: decodedToken.userId,
      username: decodedToken.username,
      role: decodedToken.role,
    };

    // Conservé pour compatibilité avec votre contrôleur meCtrl.getUsername
    // req.user = {
    //   username: decodedToken.username,
    // };

    return next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ error: "Session expirée, veuillez vous reconnecter." });
    }
    return res
      .status(401)
      .json({ error: "Jeton d'authentification invalide." });
  }
};
