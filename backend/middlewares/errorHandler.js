const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Mongoose validation error
  if (err.name === "ValidationError" && err.errors) {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      message: "Validation Error",
      details: errors,
    });
  }

  // Mongoose duplicate key error
  if (err.code === 11000 && err.keyPattern) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({
      message: `Duplicate value for ${field}`,
      details: `${field} already exists`,
    });
  }

  // Mongoose cast error (invalid ObjectId)
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID format",
      details: err.message,
    });
  }

  // Joi validation error
  if (err.isJoi) {
    return res.status(400).json({
      message: "Validation Error",
      details: err.details.map((d) => d.message),
    });
  }

  // Custom error with statusCode
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    message,
    details: err.details || undefined,
  });
};

module.exports = errorHandler;
