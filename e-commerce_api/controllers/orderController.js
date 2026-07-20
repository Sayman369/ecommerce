const Order = require("../models/order");
const Cart = require("../models/cart");
const Product = require("../models/product");
const Payment = require("../models/payment");
const Customer = require("../models/customer");
const asyncHandler = require("../utils/asyncHandler");

// Create order and payment with status pending and return status code 201 with order details included or 400 if cart is empty
const createOrder = asyncHandler(async (req, res) => {
  //transaction???????
  const { shippingAddress } = req.body;

  const cart = await Cart.findOne({ customer: req.user.id }).populate(
    "items.product",
  );
  if (!cart) {
    return res.status(400).json({
      message: "Your cart is empty you cannot place order",
    });
  }

  const orderItems = [];
  let totalPrice = 0;
  for (const item of cart.items) {
    const productId = item.product._id;
    const quantity = item.quantity;

    // I think it handled in the prev process
    // const updatedProduct = await Product.findOneAndUpdate(
    //   { _id: productId, deletedAt: null, stock: { $gte: quantity } },
    //   { $inc: { stock: -quantity } },
    //   { new: true },
    // );

    // if (!updatedProduct) {
    //   return res.status(400).json({
    //     message: `Insufficient stock for product: ${item.product.name}`,
    //   });
    // }

    const unitPrice = item.product.price;
    totalPrice += unitPrice * quantity;
    orderItems.push({ product: productId, quantity, unitPrice });
  }

  const order = await Order.create({
    customer: req.user.id,
    totalPrice: totalPrice,
    status: "pending",
    shippingAddress: shippingAddress,
  });

  const payment = await Payment.create({
    order: order._id,
    customer: req.user.id,
    amount: totalPrice,
    status: "pending",
  });

  order.payment = payment._id;
  await order.save();

  res.status(201).json({
    order,
  });
});

// Returns orders details per with status code 200 or 404 if not found or deleted
const getOrders = asyncHandler(async (req, res) => {
  let query = { deletedAt: null };
  const user = await Customer.findOne({
    _id: req.user.id,
    deletedAt: null,
  });
  if (user.role != "admin") {
    query["customer"] = req.user.id;
  }
  // if (req.query.pending) {
  //   query["status"] = req.query.pending ? "pending" : "";
  // }
  const orders = await Order.find(query)
    .populate("payment")
    .populate("customer");

  if (orders.length == 0) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(200).json({
    orders,
  });
});

// Return single order details with status code 200 or 404 if not found or deleted
const getOrderById = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, deletedAt: null };
  const order = await Order.find(query).populate("payment");

  if (!order) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(200).json({
      order,
    });
  }
});

// Change order status and return status code 204 or 404 if not found or deleted
const updateOrder = asyncHandler(async (req, res) => {
  const { status } = req.body; //where status come from?
  const query = { _id: req.params.id };
  const updatedValues = { $set: { status: status } };

  let order = await Order.findOneAndUpdate(query, updatedValues, {
    new: true,
    runValidators: true,
  });

  if (!order) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(204).json();
});

// Remove order if status is pending or confirmed and return status code 204 or 400 if status otherwise or 404 if not found or deleted
const deleteOrder = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, customer: req.user.id };
  const order = await Order.findOne(query);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  if (order.status !== "pending" && order.status !== "confirmed") {
    return res.status(400).json({
      message: `Order cannot be cancelled from status: ${order.status}`,
    });
  }

  for (const item of order.items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: item.quantity },
    });
  }

  order.status = "cancelled";
  await order.save();

  if (!order) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(204).json();
});

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
