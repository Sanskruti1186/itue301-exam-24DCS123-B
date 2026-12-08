function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
}

function errorHandler(err, req, res, next) {

  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors)
      .map((error) => error.message);

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors
    });
  }

  if (err.code === 11000) {
    let message = "Duplicate record";

    if (err.keyPattern?.email) {
      message = "Email is already registered";
    }

    if (err.keyPattern?.doctorId) {
      message = "This time slot is already booked";
    }

    return res.status(409).json({
      success: false,
      message
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID"
    });
  }

  if (err.status === 400) {
    return res.status(400).json({
      success: false,
      message: "Invalid request data"
    });
  }

  console.error(err.message);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
}

module.exports = {
  notFound,
  errorHandler
};