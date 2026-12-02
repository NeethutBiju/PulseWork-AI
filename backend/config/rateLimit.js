const rateLimit = require("express-rate-limit");

const make = (limit, windowMinutes) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many requests, try again later" },
  });

module.exports = {
  apiLimiter: make(500, 15), // whole API
  authLimiter: make(50, 15), // login / register
};
