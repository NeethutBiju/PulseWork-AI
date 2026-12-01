
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("PulseWorks AI backend is running");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "PulseWorks AI API is working",
  });
});

app.listen(PORT, () => {
  console.log(`PulseWorks AI server running on port ${PORT}`);
});
