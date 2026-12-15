const express = require("express");
const userCtrl = require("../controllers/user");
const router = express.Router();
const auth = require("../middleware/auth");

router.post("/signup", auth, userCtrl.signup);
router.post("/login", userCtrl.login);

module.exports = router;
