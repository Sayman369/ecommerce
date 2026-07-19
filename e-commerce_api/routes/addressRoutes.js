const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { validateZod } = require("../middleware/zodMiddleware");
const {
  createAddressValidator,
  updateAddressValidator,
} = require("../validators/address.validator");
const {
  createAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
  changeDefaultAddress,
} = require("../controllers/addressController");

router.post("/", protect, validateZod(createAddressValidator), createAddress);

router.get("/", protect, getAddresses);

router.put("/:id", protect, validateZod(updateAddressValidator), updateAddress);

router.delete("/:id", protect, deleteAddress);

router.patch("/:id/default", protect, changeDefaultAddress);

module.exports = router;
