const express = require("express");
const router = express.Router();

const { requireAdmin } = require("../middleware/authMiddleware");
const { getStats } = require("../controllers/dashboardController");

router.get("/", requireAdmin, getStats);

module.exports = router;