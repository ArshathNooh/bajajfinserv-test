export const notFoundHandler = (_req, res) => {
  return res.status(404).json({
    message: "Route not found"
  });
};

export const globalErrorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;
  return res.status(statusCode).json({
    message: error.message || "Internal server error"
  });
};
