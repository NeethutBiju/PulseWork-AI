require("dotenv").config();

const express = require("express");
const compression = require("compression");
const morgan = require("morgan");
const mongoose = require("mongoose");

const connectDB = require("./config/db");
const corsMiddleware = require("./config/cors");
const helmetMiddleware = require("./config/helmet");
const { apiLimiter, authLimiter } = require("./config/rateLimit");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Fail fast on missing config
["MONGO_URI", "JWT_SECRET"].forEach((key) => {
  if (!process.env[key]) {
    console.error(`${key} is missing in backend/.env`);
    process.exit(1);
  }
});

const app = express();
const PORT = process.env.PORT || 5000;
const isProd = process.env.NODE_ENV === "production";

app.disable("x-powered-by");
if (isProd) app.set("trust proxy", 1); // correct client IPs behind a proxy

// Security, performance & logging
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(compression());
app.use(morgan(isProd ? "combined" : "dev"));

// Body parsers
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// Rate limiting
app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter);

// Routes (uploaded files are served only via authenticated task routes)
app.get("/", (req, res) => res.send("PulseWorks AI backend is running"));
app.get("/api/health", (req, res) =>
  res.json({
    success: true,
    message: "PulseWorks AI API is working",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  })
);
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// 404 + central error handler (must be last)
app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  const server = app.listen(PORT, () =>
    console.log(`PulseWorks AI server running on port ${PORT}`)
  );

  // Graceful shutdown
  const shutdown = (signal) => {
    console.log(`${signal} received, shutting down...`);
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  };
  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
};

process.on("unhandledRejection", (reason) =>
  console.error("Unhandled rejection:", reason)
);

startServer();
