const { z } = require("zod");
const mongoose = require("mongoose");

const createProductValidator = z.object({
  name: z
    .string({ required_error: "Product name is required" })
    .min(2, "Product name must be at least 2 characters")
    .max(100, "Product name cannot exceed 100 characters")
    .trim(),
  description: z
    .string({ required_error: "Product description is required" })
    .min(2, "Product description must be at least 2 characters")
    .max(500, "Product description cannot exceed 500 characters")
    .trim(),
  price: z.coerce
    .number({ required_error: "Product price is required" })
    .min(1, "Product price must be positive"),
  stock: z.coerce
    .number({ required_error: "Product stock is required" })
    .min(0, "Product stock must be non-negative")
    .int("Product stock must be an integer"),
  category: z
    .string({ required_error: "Category ObjectId is required" })
    .refine((val) => mongoose.isValidObjectId(val), {
      message: "Invalid category ObjectId",
    })
    .transform((val) => new mongoose.Types.ObjectId(val)),
});

const updateProductValidator = z.object({
  name: z
    .string({ required_error: "Product name is required" })
    .min(2, "Product name must be at least 2 characters")
    .max(50, "Product name cannot exceed 50 characters")
    .trim(),
  description: z
    .string({ required_error: "Product description is required" })
    .min(2, "Product description must be at least 2 characters")
    .max(500, "Product description cannot exceed 500 characters")
    .trim(),
  price: z.coerce
    .number({ required_error: "Product price is required" })
    .min(1, "Product price must be positive"),
  stock: z.coerce
    .number({ required_error: "Product stock is required" })
    .min(0, "Product stock must be non-negative")
    .int("Product stock must be an integer"),
  category: z
    .string({ required_error: "Category ObjectId is required" })
    .refine((val) => mongoose.isValidObjectId(val), {
      message: "Invalid category ObjectId",
    })
    .transform((val) => new mongoose.Types.ObjectId(val)),
});

module.exports = {
  createProductValidator,
  updateProductValidator,
};
