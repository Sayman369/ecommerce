const { z } = require("zod");

const registerValidator = z.object({
  name: z
    .string({ error: "Name is required" })
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters")
    .trim(),
  email: z
    .string({ error: "Email is required" })
    .email("Invalid email address")
    .toLowerCase()
    .trim(),
  password: z
    .string({ error: "Password is required" })
    .min(8, "Password must be at least 8 characters"),
  // .regex(
  //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
  //   "Password must contain at least one uppercase letter, one lowercase letter, and one number",
  // ),
  phone: z
    .string({ error: "Phone is required" })
    .regex(/^01[0125][0-9]{8}$/, { error: "Invalid phone number format" }),
  role: z
    // .string({ error: "role is required" })
    .enum(["admin", "customer"])
    .optional(),
});

const loginValidator = z.object({
  email: z
    .string({ error: "Email is required" })
    .email("Invalid email address")
    .trim(),
  password: z
    .string({ error: "Password is required" })
    .min(8, "Password is required"),
});

module.exports = {
  registerValidator,
  loginValidator,
};
