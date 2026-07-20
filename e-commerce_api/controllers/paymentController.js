const Payment = require("../models/payment");
const Order = require("../models/order");
const Cart = require("../models/cart");
const asyncHandler = require("../utils/asyncHandler");

// Create payment and clear cart and return status code 201 with payment details or 400 if order already paid before or 404 if order or payment not found or deleted
const createPayment = asyncHandler(async (req, res) => {
  //Transaction?????
  const { method } = req.body;

  const orderQuery = {
    _id: req.params.orderId,
    customer: req.user._id,
    deletedAt: null,
  };
  const order = await Order.findOne(orderQuery);
  if (!order) {
    return res.status(404).json("Not found or deleted");
  }

  const paymentQuery = { order: order._id, deletedAt: null };
  const payment = await Payment.findOne(paymentQuery);
  if (!payment) {
    return res.status(404).json({ message: "Not found or deleted" });
  }
  if (payment.status === "paid") {
    return res.status(400).json({ message: "Order already paid" });
  }

  const cart = await Cart.findOne({ customer: req.user.id }).populate(
    "items.product",
  );

  cart.items = [];
  await cart.save();

  payment.status = "paid";
  payment.method = method;
  await payment.save();

  order.status = "confirmed";
  await order.save();

  res.status(201).json({
    payment,
  });
});

// Return payment details with status code 200 or 404 if order or payment not found or deleted
const getPaymentById = asyncHandler(async (req, res) => {
  const orderQuery = {
    _id: req.params.orderId,
    customer: req.user._id,
  };

  const order = await Order.findOne(orderQuery);
  if (!order) {
    return res.status(404).json({ message: "Not found or deleted" });
  }

  const paymentQuery = { order: order._id, deletedAt: null };
  const payment = await Payment.findOne(paymentQuery);
  if (!payment) {
    return res.status(404).json({ message: "Not found or deleted" });
  }

  res.status(200).json({ payment });
});

module.exports = {
  createPayment,
  getPaymentById,
};
