const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

// Middlewares
const auth = require("../middleware/auth");
const authorizeRole = require("../middleware/authorizeRole");
const {
  loginLimiter,
  emailActionLimiter,
  tokenCheckLimiter,
} = require("../middleware/rateLimiter");

// Contrôleurs
const playidsCtrl = require("../controllers/playids");
const playdataCtrl = require("../controllers/playdata");
const resourceCtrl = require("../controllers/resource");
const userCtrl = require("../controllers/user");
const meCtrl = require("../controllers/me");
const mailerCtrl = require("../controllers/mailer");

// Raccourci pratique pour les routes réservées à l'édition
const canEdit = [auth, authorizeRole("editor", "admin")];

// --- Santé & diagnostic ---
router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.get("/mongo", (req, res) => {
  res.json({ status: mongoose.connection.readyState });
});

// --- Authentification & vérification e-mail ---

// router.post("/auth/signup", emailActionLimiter, userCtrl.signup);

// Validation de l'inscription via le lien reçu par mail (publique)
router.post("/signup-invite", authCtrl.signupWithInvite);

//login avec limiteur
router.post("/auth/login", loginLimiter, userCtrl.login);

router.post("/forgot-password", emailActionLimiter, mailerCtrl.passwordReset);
router.post("/reset-password", tokenCheckLimiter, mailerCtrl.verifyResetToken);

router.post("/verify-email", tokenCheckLimiter, mailerCtrl.verifyEmail);
router.post(
  "/resend-verification",
  emailActionLimiter,
  mailerCtrl.resendVerificationEmail,
);

//admin
// Envoi de l'invitation (réservé à un admin connecté)
router.post("/invite", auth, authorizeRole("admin"), userCtrl.sendInvite);
//obtenir informations sur tous les utilisateurs
router.get(
  "/users/admin-list",
  auth,
  authorizeRole("admin"),
  userCtrl.getAdminUsersList,
);
//mise à jour du rôle d'un util
router.patch(
  "/users/:id/role",
  auth,
  authorizeRole("admin"),
  userCtrl.updateUserRole,
);

// --- Utilisateurs ---
router.get("/me", auth, meCtrl.getUsername);
router.get("/users", auth, canEdit, userCtrl.getAllUsers);
router.patch(
  "/me/email",
  auth,
  authorizeRole("viewer", "editor"),
  meCtrl.updateMyEmail,
);
router.patch(
  "/me/password",
  auth,
  authorizeRole("viewer", "editor"),
  meCtrl.updateMyPassword,
);
router.delete(
  "/me",
  auth,
  authorizeRole("viewer", "editor"),
  meCtrl.deleteMyAccount,
);

// --- PlayIDs ---
router.get("/playids/:id", playidsCtrl.getOnePlayids);
router.post("/playids", canEdit, playidsCtrl.createPlayids);
router.put("/playids/:id", canEdit, playidsCtrl.modifyPlayids);
router.delete("/playids/:id", canEdit, playidsCtrl.deletePlayids);

// --- Resources ---
router.get("/resources/:id", resourceCtrl.getOneResource);
router.post("/resources", canEdit, resourceCtrl.createResource);
router.put("/resources/:id", canEdit, resourceCtrl.modifyResource);
router.delete("/resources/:id", canEdit, resourceCtrl.deleteResource);

// --- PlayDatas ---
router.get("/playdatas/:id", playdataCtrl.getOnePlayData);
router.post("/playdatas", canEdit, playdataCtrl.createPlayData);
router.put("/playdatas/:id", canEdit, playdataCtrl.modifyPlayData);
router.delete("/playdatas/:id", canEdit, playdataCtrl.deletePlayData);

module.exports = router;
