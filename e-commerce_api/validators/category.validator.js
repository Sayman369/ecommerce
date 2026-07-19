const { z } = require("zod");

const createCategoryValidator = z.object({
  name: z
    .string({ error: "Category name is required" })
    .min(2, "Category name must be at least 2 characters")
    .max(50, "Category name cannot exceed 50 characters")
    .trim(),
  description: z
    .string({ error: "Category description is required" })
    .min(2, "Category description must be at least 2 characters")
    .max(200, "Category description cannot exceed 200 characters")
    .trim(),
});

const updateCategoryValidator = z.object({
  name: z
    .string({ error: "Category name is required" })
    .min(2, "Category name must be at least 2 characters")
    .max(50, "Category name cannot exceed 50 characters")
    .trim(),
  description: z
    .string({ error: "Category description is required" })
    .min(2, "Category description must be at least 2 characters")
    .max(200, "Category description cannot exceed 200 characters")
    .trim(),
});

module.exports = {
  createCategoryValidator,
  updateCategoryValidator,
};
