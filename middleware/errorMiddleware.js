const { ZodError } = require("zod");
const formatZodError = require("../utils/formatZodError");

const errorHandler = (err, req, res, next) => {
  if (err instanceof ZodError) {
    const formattedErrors = formatZodError(err);

    return res.status(400).json({
      success: false,
      message: "Validation Error",
      errors: formattedErrors,
    });
  }

  //Duplicate Key Error (MongoDB code 11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({
      success: false,
      message: `The ${field} already exists.`,
    });
  }

  console.error("Unhandled Error:", err);

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};

module.exports = errorHandler;
