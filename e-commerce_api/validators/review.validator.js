const { z } = require("zod");

const createReviewValidator = z.object({
  comment: z
    .string({ error: "Comment is required" })
    .min(2, "Comment must be at least 2 characters")
    .max(500, "Comment cannot exceed 500 characters")
    .trim(),
  rating: z
    .int({ error: "Rating is required" })
    .min(1, "Rating should be at least 1")
    .max(5, "Rating should be at most 5"),
  // customer: z
  //   .string({ error: "User ObjectId is required" })
  //   .refine((val) => mongoose.isValidObjectId(val), {
  //     error: "Invalid user ObjectId",
  //   })
  //   .transform((val) => new mongoose.Types.ObjectId(val)),
  // product: z
  //   .string({ error: "Product ObjectId is required" })
  //   .refine((val) => mongoose.isValidObjectId(val), {
  //     error: "Invalid product ObjectId",
  //   })
  //   .transform((val) => new mongoose.Types.ObjectId(val)),
});

module.exports = {
  createReviewValidator,
};
