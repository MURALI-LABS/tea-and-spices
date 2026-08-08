const express = require("express");

const router = express.Router();

const { requireAdmin } = require("../middleware/authMiddleware");

const {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// Catalog reads stay public for the storefront; writes are admin-only.
router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", requireAdmin, addProduct);
router.put("/:id", requireAdmin, updateProduct);
router.delete("/:id", requireAdmin, deleteProduct);

module.exports = router;
