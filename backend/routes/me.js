const express = require("express");
const meCtrl = require("../controllers/me");
const router = express.Router();
const auth = require("../middleware/auth");

router.get("/", auth, meCtrl.getUsername);

module.exports = router;
