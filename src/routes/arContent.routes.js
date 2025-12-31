const express = require("express");
const router = express.Router();
const controller = require("../controllers/arContent.controller");

router.get("/", controller.getAllContent);
router.post("/", controller.createContent);
router.put("/:id", controller.updateContent);
router.delete("/:id", controller.deleteContent);

module.exports = router;
