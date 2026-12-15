const express = require("express");
const resourceCtrl = require("../controllers/resource");
const router = express.Router();
const auth = require("../middleware/auth");

router.post("/", auth, resourceCtrl.createResource);
router.put("/:id", auth, resourceCtrl.modifyResource);
router.delete("/:id", auth, resourceCtrl.deleteResource);
router.get("/:id", resourceCtrl.getOneResource);

module.exports = router;
