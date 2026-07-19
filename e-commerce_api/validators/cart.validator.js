const { z } = require("zod");
const mongoose = require("mongoose");

const createCartItemValidator = z.object({
  //   customer: z
  //     .string({ error: "User ObjectId is required" })
  //     .refine((val) => mongoose.isValidObjectId(val), {
  //       error: "Invalid user ObjectId",
  //     })
  //     .transform((val) => new mongoose.Types.ObjectId(val)),
  items: z.object({
    product: z
      .string({ error: "Product ObjectId is required" })
      .refine((val) => mongoose.isValidObjectId(val), {
        error: "Invalid product ObjectId",
      })
      .transform((val) => new mongoose.Types.ObjectId(val)),
    price: z
      .number({ error: "Product price is required" })
      .min(1, "Product price must be positive"),
    quantity: z
      .number({ error: "Product quantity is required" })
      .min(0, "Product quantity must be non negative"),
  }),
});

module.exports = {
  createCartItemValidator,
};
