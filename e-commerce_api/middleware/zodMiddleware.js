const { z } = require("zod");

// Zod validation middleware for request body
const validateZod = (schema) => {
  return async (req, res, next) => {
    try {
      // Validate and parse request body
      const validatedData = await schema.parseAsync(req.body);

      // Replace req.body with validated & transformed data
      req.body = validatedData;

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors = error.issues.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        }));

        return res.status(400).json({
          message: "Validation failed",
          errors: formattedErrors,
        });
      }

      console.log("here");
      return res.status(500).json({
        message: "Internal server error during validation",
      });
    }
  };
};

module.exports = { validateZod };
