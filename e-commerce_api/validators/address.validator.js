const { z } = require("zod");

const createAddressValidator = z.object({
  label: z
    .string({ error: "Label is required" })
    .min(2, "Label must be at least 2 characters")
    .max(100, "Label cannot exceed 100 characters")
    .trim(),
  street: z
    .string({ error: "Street is required" })
    .min(2, "Street must be at least 2 characters")
    .max(100, "Street cannot exceed 100 characters")
    .trim(),
  city: z
    .string({ error: "City is required" })
    .min(2, "City must be at least 2 characters")
    .max(100, "City cannot exceed 100 characters")
    .trim(),
  country: z
    .string({ error: "Country is required" })
    .min(2, "Country must be at least 2 characters")
    .max(100, "Country cannot exceed 100 characters")
    .trim(),
  isDefault: z.boolean({ error: "isDefault is required" }),
});

const updateAddressValidator = z.object({
  label: z
    .string({ error: "Label is required" })
    .min(2, "Label must be at least 2 characters")
    .max(100, "Label cannot exceed 100 characters")
    .trim(),
  street: z
    .string({ error: "Street is required" })
    .min(2, "Street must be at least 2 characters")
    .max(100, "Street cannot exceed 100 characters")
    .trim(),
  city: z
    .string({ error: "City is required" })
    .min(2, "City must be at least 2 characters")
    .max(100, "City cannot exceed 100 characters")
    .trim(),
  country: z
    .string({ error: "Country is required" })
    .min(2, "Country must be at least 2 characters")
    .max(100, "Country cannot exceed 100 characters")
    .trim(),
});

module.exports = {
  createAddressValidator,
  updateAddressValidator,
};
