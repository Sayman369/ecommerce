const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
// const { validateZod } = require("../middleware/zodMiddleware");
// const {
//   createAddressValidator,
//   updateAddressValidator,
// } = require("../validators/address.validator");
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");

router.post("/", protect, createOrder);

router.get("/", protect, getOrders);

router.get("/:id", protect, getOrderById);

router.put("/:id/status", protect, updateOrder);

router.delete("/:id", protect, deleteOrder);

module.exports = router;
