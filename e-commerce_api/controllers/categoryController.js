const Category = require("../models/category");
const Product = require("../models/product");
const asyncHandler = require("../utils/asyncHandler");

// Create new category and return status code 200
const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  const category = await Category.create({
    name: name,
    description: description,
    image: req.file ? req.file.path : null,
  });

  res.status(201).json({
    category,
  });
});

// Return all categories with status code 200 or 404 if not found or deleted
const getCategories = asyncHandler(async (req, res) => {
  let name, query, categories;

  if (req.query.name) {
    query = { name: req.query.name, deletedAt: null };
    categories = await Category.find(query);
  } else {
    query = { deletedAt: null };
    categories = await Category.find(query);
  }

  if (categories.length == 0) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(200).json({
      categories,
    });
  }
});

// Return one category by ID with status code 200 or 404 if not found or deleted
const getCategoryById = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, deletedAt: null };
  const category = await Category.findOne(query);

  if (!category) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  }

  return res.status(200).json({
    category,
  });
});

// Edit existing category and return status code 204 or 404 if not found or deleted
const updateCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  const query = { _id: req.params.id, deletedAt: null };
  const updatedValues = { $set: { name: name, description: description } };
  if (req.file) {
    updatedValues["image"] = req.file.path;
  }

  let category = await Category.findOneAndUpdate(query, updatedValues, {
    new: true,
    runValidators: true,
  });

  if (!category) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(204).json();
  }
});

// Remove existing empty category and return status code 204 or 400 if category linked to products or 404 if not found or deleted
const deleteCategory = asyncHandler(async (req, res) => {
  const productQuery = { category: req.params.id };
  const productExists = await Product.exists(productQuery).populate("category");
  if (productExists) {
    return res.status(400).json({
      message:
        "category cannot be deleted unless it is not linked to any products",
    });
  }

  const query = { _id: req.params.id, deletedAt: null };
  const updatedValues = { $set: { deletedAt: Date() } };
  let category = await Category.findOneAndUpdate(query, updatedValues);

  if (!category) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(204).json();
  }
});

module.exports = {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
