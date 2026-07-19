const express = require("express");
const router = express.Router();
const upload = require("../middleware/multerMiddleware");
const { protect, admin } = require("../middleware/authMiddleware");
const { validateZod } = require("../middleware/zodMiddleware");
const {
  createProductValidator,
  updateProductValidator,
} = require("../validators/product.validator");
const { createReviewValidator } = require("../validators/review.validator");
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const {
  createReview,
  getReviews,
  deleteReview,
} = require("../controllers/reviewController");

router.post(
  "/",
  protect,
  admin,
  upload.single("image"),
  validateZod(createProductValidator),
  createProduct,
);

router.get("/", getProducts);

router.get("/:id", getProductById);

router.put(
  "/:id",
  protect,
  admin,
  upload.single("image"),
  validateZod(updateProductValidator),
  updateProduct,
);

router.delete("/:id", protect, admin, deleteProduct);

// Review product routes

router.post(
  "/:id/reviews",
  protect,
  validateZod(createReviewValidator),
  createReview,
);

router.get("/:id/reviews", getReviews);

router.delete("/:productId/reviews/:reviewId", protect, deleteReview);

module.exports = router;
