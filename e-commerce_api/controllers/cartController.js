const Cart = require("../models/cart");
const Product = require("../models/product");
const asyncHandler = require("../utils/asyncHandler");

// Add item to cart and return status code 201 with cart included or 404 if product not found or deleted or 400 if product stock is less than needed quantity
const createCartItem = asyncHandler(async (req, res) => {
  const { items } = req.body;

  const productQuery = { _id: items.product, deletedAt: null };
  const productExists = await Product.findOne(productQuery);
  if (!productExists) {
    return res.status(404).json({
      message: `Product Not found or deleted`,
    });
  }

  if (productExists.stock < items.quantity) {
    return res
      .status(400)
      .json({ message: `Insufficient stock for ${productExists.name}` });
  }

  productExists.stock -= items.quantity;
  await productExists.save();

  let addedProduct = {
    product: items.product,
    price: items.price,
    quantity: items.quantity,
  };

  let cart;
  const cartQuery = { customer: req.user.id, deletedAt: null };

  const cartExists = await Cart.findOne(cartQuery);

  if (cartExists) {
    const itemExists = cartExists.items.find(
      (val) => val.product.toString() === items.product.toString(),
    );

    if (itemExists) {
      itemExists.quantity += items.quantity;
      itemExists.price = items.price;
    } else {
      cartExists.items.push(addedProduct);
    }

    cart = await cartExists.save();
  } else {
    cart = await Cart.create({
      customer: req.user.id,
      items: [addedProduct],
    });
  }

  await cart.populate("items.product");

  res.status(201).json({
    cart,
  });
});

// Returns status code 200 with cart included
const getCart = asyncHandler(async (req, res) => {
  const query = { customer: req.user.id, deletedAt: null };
  const cartItems = await Cart.find(query).populate("items.product");

  res.status(200).json({
    cartItems,
  });
});

// Edit cart item quantity and return status code 204
const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;

  const cartQuery = { customer: req.user.id, deletedAt: null };
  let cartExists = await Cart.findOne(cartQuery);

  let itemExists = cartExists.items.find(
    (val) => val.product.toString() === req.params.id,
  );
  itemExists.quantity = quantity;
  await cartExists.save();

  res.status(204).json();
});

// Remove item from cart abd return status code 204
const deleteCartItem = asyncHandler(async (req, res) => {
  const cartQuery = { customer: req.user.id, deletedAt: null };
  let cartExists = await Cart.findOne(cartQuery);

  let itemExists = cartExists.items.find(
    (val) => val.product.toString() === req.params.id,
  );

  let productQuery = { _id: req.params.id, deletedAt: null };
  const updatedValues = { $inc: { stock: itemExists.quantity } };
  let returnedProduct = await Product.findOneAndUpdate(productQuery, updatedValues);

  cartExists.items = cartExists.items.filter(
    (val) => val.product.toString() !== req.params.id,
  );
  await cartExists.save();

  res.status(204).json();
});

// Remove cart for user and return status code 204 or 404 if not found or deleted
const deleteCart = asyncHandler(async (req, res) => {
  const query = { customer: req.user.id, deletedAt: null };
  const updatedValues = { $set: { deletedAt: Date() } };

  let category = await Cart.findOneAndUpdate(query, updatedValues);

  if (!category) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(204).json();
});

module.exports = {
  createCartItem,
  getCart,
  updateCartItem,
  deleteCartItem,
  deleteCart,
};
