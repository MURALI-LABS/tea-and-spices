const express = require("express");
const router = express.Router();

const { requireAdmin } = require("../middleware/authMiddleware");

const {
  getOrders,
  getOrderById,
  addOrder,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");

// Storefront checkout (POST /) stays public; order management is admin-only.
router.get("/", requireAdmin, getOrders);
router.get("/:id", requireAdmin, getOrderById);
router.post("/", addOrder);
router.put("/:id", requireAdmin, updateOrder);
router.delete("/:id", requireAdmin, deleteOrder);

module.exports = router;