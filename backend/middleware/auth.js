const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("La variable JWT_SECRET est manquante dans le fichier .env");
}

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const decodedToken = jwt.verify(token, JWT_SECRET);
    const userId = decodedToken.userId;
    const userName = decodedToken.username;
    req.auth = {
      userId: userId,
    };
    req.user = {
      username: userName,
    };
    next();
  } catch (error) {
    res.status(401).json({ error });
  }
};
