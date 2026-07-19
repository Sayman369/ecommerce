const Customer = require("../models/customer");
const asyncHandler = require("../utils/asyncHandler");

const getProfile = asyncHandler(async (req, res, next) => {
  const query = { _id: req.user.id, deletedAt: null };
  const customer = await Customer.findOne(query).select("-password");

  if (!customer) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(200).json({
      customer,
    });
  }
});

const updateProfile = asyncHandler(async (req, res, next) => {
  const { name, email, phone } = req.body;

  if (email) {
    const emailExists = await Customer.findOne({
      email: email,
      _id: { $ne: req.user.id },
      deletedAt: null,
    });
    if (emailExists) {
      return res.status(400).json({
        message: "Email already in use",
      });
    }
  }

  const query = { _id: req.user.id, deletedAt: null };
  const updatedValues = {
    $set: {
      name: name,
      email: email,
      phone: phone,
    },
  };

  const customer = await Customer.findOneAndUpdate(query, updatedValues, {
    new: true,
    runValidators: true,
  }).select("-password");

  if (!customer) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(204).json();
  }
});

module.exports = {
  getProfile,
  updateProfile,
};