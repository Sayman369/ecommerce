const mongoose = require("mongoose");

const Customer = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    },  
    password: {
      type: String,
      required: true,
      minLength: 8,
    },
    phone: {
      type: String,
      // required: true,
      match: /^01[0125][0-9]{8}$/,
    },
    role: {
      type: String,
      enum: ["customer", "admin"],
      default: "customer",
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Customer", Customer);
