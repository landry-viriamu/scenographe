module.exports = (...allowedRoles) => {
  return (req, res, next) => {
    // Sécurité : s'assurer que le middleware `auth` a bien été exécuté avant
    if (!req.auth || !req.auth.role) {
      return res.status(401).json({ error: "Authentification requise." });
    }

    if (!allowedRoles.includes(req.auth.role)) {
      return res.status(403).json({
        error:
          "Accès refusé : vous n'avez pas les permissions nécessaires pour effectuer cette action.",
      });
    }

    return next();
  };
};
