const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");

const {
  createPayment,
  getPaymentById,
} = require("../controllers/paymentController");

router.get("/:orderId", protect, getPaymentById);

router.post("/:orderId", protect, createPayment);

module.exports = router;
