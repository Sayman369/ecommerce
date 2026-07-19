const Product = require("../models/product");
const Category = require("../models/category");
const asyncHandler = require("../utils/asyncHandler");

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
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(200).json({
      products,
    });
  }
});

const getProductById = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, deletedAt: null };
  const product = await Product.findOne(query).populate("category");

  if (!product) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(200).json({
      product,
    });
  }
});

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
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(204).json();
  }
});

const deleteProduct = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, deletedAt: null };
  const updatedValues = { $set: { deletedAt: Date() } };

  let product = await Product.findOneAndUpdate(query, updatedValues);

  if (!product) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(204).json();
  }
});

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
