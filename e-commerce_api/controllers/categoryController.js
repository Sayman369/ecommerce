const Category = require("../models/category");
const Product = require("../models/product");
const asyncHandler = require("../utils/asyncHandler");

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
