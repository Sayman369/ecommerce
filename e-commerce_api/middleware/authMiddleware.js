const jwt = require("jsonwebtoken");
const asyncHandler = require("../utils/asyncHandler");
const User = require("../models/customer");

const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    res.status(401);
    throw Error("Not authorized, No token provided");
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decode.id).select("-password");

    if (!req.user) {
      res.status(401);
      throw Error("Not authorized, Invalid Token");
    }

    next();
  } catch {
    res.status(401);
    throw Error("Not authorized, Invalid Token");
  }
});

const admin = asyncHandler(async (req, res, next) => {
  if (req.user && req.user.role == "admin") {
    next();
  } else {
    res.status(403);
    throw Error("Forbidden, Not allowed to customers to access this resource");
  }
});

module.exports = { protect, admin };
