const express = require("express");
const aiController = require("../controllers/ai.controller.js"); // ✅ fixed path
const router = express.Router();

router.post("/get-review", aiController.getReview);

module.exports = router;
