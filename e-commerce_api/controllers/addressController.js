const User = require("../models/customer");
const Address = require("../models/address");
const asyncHandler = require("../utils/asyncHandler");

const createAddress = asyncHandler(async (req, res) => {
  const { label, street, city, country, isDefault } = req.body;

  const address = await Address.create({
    label: label,
    street: street,
    city: city,
    country: country,
    isDefault: isDefault,
    customer: req.user._id,
  });

  res.status(201).json({
    address,
  });
});

const getAddresses = asyncHandler(async (req, res) => {
  const query = { customer: req.user._id, deletedAt: null };
  const addresses = await Address.find(query).populate("customer");

  if (addresses.length == 0) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(200).json({
      addresses,
    });
  }
});

const updateAddress = asyncHandler(async (req, res) => {
  const { label, street, city, country } = req.body;

  const query = { _id: req.params.id, customer: req.user._id, deletedAt: null };
  const updatedValues = {
    $set: {
      label: label,
      street: street,
      city: city,
      country: country,
    },
  };

  let address = await Address.findOneAndUpdate(query, updatedValues, {
    new: true,
    runValidators: true,
  });

  if (!address) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(204).json();
  }
});

const deleteAddress = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, customer: req.user._id, deletedAt: null };
  const updatedValues = { $set: { deletedAt: Date() } };

  const AddressesCountQuery = { customer: req.user._id, deletedAt: null };
  const AddressesCount = await Address.find(AddressesCountQuery);
  console.log(AddressesCount);
  if (AddressesCount.length == 1) {
    return res.status(400).json({
      message: "You should keep at least 1 address left",
    });
  }

  const address = await Address.findOneAndDelete(query, updatedValues);

  if (!address) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(204).json();
  }
});

const changeDefaultAddress = asyncHandler(async (req, res) => {
  const query = { _id: req.params.id, customer: req.user._id, deletedAt: null };
  const result = await Address.findOne(query);

  if (!result) {
    return res.status(404).json({
      message: "Not found or deleted",
    });
  }

  const updatedValues = { $set: { isDefault: !result.isDefault } };

  const address = await Address.findOneAndUpdate(query, updatedValues);

  if (!address) {
    res.status(404).json({
      message: "Not found or deleted",
    });
  } else {
    res.status(204).json();
  }
});

module.exports = {
  createAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
  changeDefaultAddress,
};
