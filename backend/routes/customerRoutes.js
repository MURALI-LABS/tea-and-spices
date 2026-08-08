const express = require("express");
const router = express.Router();

const { requireAdmin } = require("../middleware/authMiddleware");

const {
  getCustomers,
  deleteCustomer,
} = require("../controllers/customerController");

router.get("/", requireAdmin, getCustomers);
router.delete("/:id", requireAdmin, deleteCustomer);

module.exports = router;