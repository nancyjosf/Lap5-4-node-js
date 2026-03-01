import AppError from "../Utils/appError.js";

const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";

  if (err.code === 11000) {
    const duplicatedField =
      Object.keys(err.keyValue || {}).join(", ") || "field";
    return res.status(409).json({
      status: "fail",
      message: `${duplicatedField} already exists`,
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      status: "fail",
      message: `Invalid ${err.path}`,
    });
  }

  if (!(err instanceof AppError)) {
    console.error("Unexpected Error:", err);
  }

  res.status(statusCode).json({
    status: err.status || "error",
    message,
  });
};

export default globalErrorHandler;
