const { log, error } = require("console");
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/Inventory");
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connecting error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
