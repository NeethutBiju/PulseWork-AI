const notFound = (req, res) => {
  res
    .status(404)
    .json({ success: false, message: `Route not found: ${req.originalUrl}` });
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
  let message = err.message || "Server error";

  if (err.name === "MulterError") {
    status = 400;
    if (err.code === "LIMIT_FILE_SIZE") message = "File exceeds the 10MB limit";
  } else if (err.name === "ValidationError") {
    status = 400;
  } else if (err.code === 11000) {
    status = 409;
    message = "Email is already registered";
  } else if (/is not allowed$/.test(message)) {
    status = 400;
  }

  if (status === 500 && process.env.NODE_ENV === "production") {
    message = "Server error";
  }

  res.status(status).json({ success: false, message });
};

module.exports = { notFound, errorHandler };
