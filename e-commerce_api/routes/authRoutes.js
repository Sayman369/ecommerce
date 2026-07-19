const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");
const { validateZod } = require("../middleware/zodMiddleware");
const {
  registerValidator,
  loginValidator,
} = require("../validators/customer.validator");

router.post("/register", register);
router.post("/login", validateZod(loginValidator), login);

module.exports = router;
