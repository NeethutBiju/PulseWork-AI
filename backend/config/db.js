const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    mongoose.connection.on("disconnected", () =>
      console.warn("MongoDB disconnected")
    );

    const connection = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(
      `MongoDB connected: ${connection.connection.host} / db: ${connection.connection.name}`
    );
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    console.error(
      "Check MONGO_URI in backend/.env and that your IP is allowed in Atlas > Network Access."
    );
    process.exit(1);
  }
};

module.exports = connectDB;
