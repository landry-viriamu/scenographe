require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const apiRoutes = require("./routes/route");

const app = express();

// Indispensable derrière un reverse proxy (Nginx, Apache, Cloudflare...) pour express-rate-limit
app.set("trust proxy", 1);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connexion à MongoDB réussie"))
  .catch((error) =>
    console.error("Connexion à MongoDB échouée :", error.message),
  );

app.use(express.json());

// Montage de toutes les routes sous le préfixe /api
app.use("/api", apiRoutes);

// Gestion des routes /api/* inexistantes (404)
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Route API introuvable." });
});

module.exports = app;
