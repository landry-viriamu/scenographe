const express = require("express");
const playidsCtrl = require("../controllers/playids");
const router = express.Router();
const auth = require("../middleware/auth");

router.post("/", auth, playidsCtrl.createPlayids);
router.put("/:id", auth, playidsCtrl.modifyPlayids);
router.delete("/:id", auth, playidsCtrl.deletePlayids);
router.get("/:id", playidsCtrl.getOnePlayids);

module.exports = router;
