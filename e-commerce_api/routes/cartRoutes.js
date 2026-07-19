const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { validateZod } = require("../middleware/zodMiddleware");
const { createCartItemValidator } = require("../validators/cart.validator");
const {
  createCartItem,
  getCart,
  updateCartItem,
  deleteCart,
  deleteCartItem,
} = require("../controllers/cartController");

router.post(
  "/items",
  protect,
  validateZod(createCartItemValidator),
  createCartItem,
);

router.get("/", protect, getCart);

router.put("/items/:id", protect, updateCartItem);

router.delete("/items/:id", protect, deleteCartItem);

router.delete("/", protect, deleteCart);

module.exports = router;
