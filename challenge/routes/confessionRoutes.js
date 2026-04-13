const express = require("express");
const router = express.Router();

const controller = require("../controllers/confessionController");

// Routes only delegate — no logic here
router.post("/", controller.createConfession);
router.get("/", controller.getAllConfessions);
router.get("/category/:cat", controller.getConfessionsByCategory);
router.get("/:id", controller.getConfessionById);
router.delete("/:id", controller.deleteConfession);

module.exports = router;