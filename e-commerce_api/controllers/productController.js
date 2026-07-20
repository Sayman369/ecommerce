const Product = require("../models/product");
const Category = require("../models/category");
const asyncHandler = require("../utils/asyncHandler");

// Add product and return status code 201 with product included
const createProduct = asyncHandler(async (req, res, next) => {
  const { name, description, price, stock, category } = req.body;

  const product = await Product.create({
    name: name,
    description: description,
    price: price,
    stock: stock,
    category: category,
    image: req.file ? req.file.path : null,
  });

  res.status(201).json({
    product,
  });
});

// Return all prodcuts with status code 200 or 404 if not found or deleted
const getProducts = asyncHandler(async (req, res, next) => {
  let query = { deletedAt: null };
  let matchedCategory;

  if (req.query.category) {
    const categoryQuery = {
      name: { $regex: req.query.category, $options: "i" },
      deletedAt: null,
    };
    matchedCategory = await Category.findOne(categoryQuery);
  }
  if (matchedCategory) {
    query["category"] = matchedCategory._id;
  }
  if (req.query.stock) {
    query["stock"] = req.query.stock > 0 ? { $gte: req.query.stock } : 0;
  }
  if (req.query.minPrice) {
    query["price"] = query["price"] || {};
    query["price"].$gte = req.query.minPrice;
  }
  if (req.query.maxPrice) {
    query["price"] = query["price"] || {};
    query["price"].$lte = req.query.maxPrice;
  }
  if (req.query.name) {
    query["name"] = { $regex: req.query.name, $options: "i" };
  }

  const products = await Product.find(query).populate("category");

  if (products.length == 0) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(200).json({
    products,
  });
});

// Return single product by ID with status 200 or 404 if not found or deleted
const getProductById = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, deletedAt: null };
  const product = await Product.findOne(query).populate("category");

  if (!product) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(200).json({
    product,
  });
});

// Edit product details and return status code 204 or 404 if not found or deleted
const updateProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock, category } = req.body;

  const query = { _id: req.params.id, deletedAt: null };
  const updatedValues = {
    $set: {
      name: name,
      description: description,
      price: price,
      stock: stock,
      category: category,
    },
  };
  if (req.file) {
    updatedValues["image"] = req.file.path;
  }

  let product = await Product.findOneAndUpdate(query, updatedValues, {
    new: true,
    runValidators: true,
  }).populate("category");

  if (!product) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(204).json();
});

// Remove product and return status code 204 or 404 if not found or deleted
const deleteProduct = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, deletedAt: null };
  const updatedValues = { $set: { deletedAt: Date() } };

  let product = await Product.findOneAndUpdate(query, updatedValues);

  if (!product) {
    return Fres.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(204).json();
});

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
