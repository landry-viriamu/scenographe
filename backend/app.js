const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const app = express();
const userRoutes = require("./routes/user");
const playidsRoutes = require("./routes/playids");
const resourceRoutes = require("./routes/resource");
const playdataRoutes = require("./routes/playdata");
const meRoutes = require("./routes/me");

//CONNEXION A MONGODB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connexion à MongoDB réussie"))
  .catch((error) =>
    console.error("Connexion à MongoDB échouée :", error.message),
  );

app.use(express.json());

//POUR CORS
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content, Accept, Content-Type, Authorization",
  );
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, PATCH, OPTIONS",
  );
  next();
});

app.use("/api/playids", playidsRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/playdatas", playdataRoutes);
app.use("/api/auth", userRoutes);
app.use("/api/me", meRoutes);

module.exports = app;
