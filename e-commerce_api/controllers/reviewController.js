const Review = require("../models/review");
const Product = require("../models/product");
const asyncHandler = require("../utils/asyncHandler");

const createReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const query = { customer: req.user.id, product: req.params._id };
  const existingReview = await Review.findOne(query); /*.populate("customer")*/

  if (existingReview) {
    return res.status(400).json({
      message: "You can make one review for one product only",
    });
  } else {
    const review = await Review.create({
      rating: rating,
      comment: comment,
      customer: req.user.id,
      product: req.params.id,
    });

    res.status(201).json({
      review,
    });
  }
});

const getReviews = asyncHandler(async (req, res) => {
  const query = { product: req.params.id };
  const reviews = await Review.find(query).populate("customer");

  if (reviews.length == 0) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  let avergeRating = reviews.reduce((sum, val) => sum + val.rating, 0);
  avergeRating /= reviews.length;

  res.status(200).json({
    reviews,
    avergeRating: avergeRating,
  });
});

const deleteReview = asyncHandler(async (req, res) => {
  const query = {
    _id: req.params.reviewId,
    product: req.params.productId,
    customer: req.user.id,
  };
  const updatedValues = { $set: { deletedAt: Date() } };

  const review = await Review.findOneAndUpdate(query, updatedValues);

  if (!review) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  res.status(204).json();
});

module.exports = {
  createReview,
  getReviews,
  deleteReview,
};
