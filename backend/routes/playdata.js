const express = require("express");
const playdataCtrl = require("../controllers/playdata");
const router = express.Router();
const auth = require("../middleware/auth");

router.post("/", auth, playdataCtrl.createPlayData);
router.put("/:id", auth, playdataCtrl.modifyPlayData);
router.delete("/:id", auth, playdataCtrl.deletePlayData);
router.get("/:id", playdataCtrl.getOnePlayData);

module.exports = router;
