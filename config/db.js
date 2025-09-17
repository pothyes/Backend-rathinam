const mongoose = require("mongoose");
require("dotenv").config();

const connectDb = async () => {
  try {
    const uri = process.env.MONGURL;
    if (!uri) {
      throw new Error("MongoDB connection string is missing. Check your .env file.");
    }

    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Mongodb connection error:", error.message);
  }
};

module.exports = connectDb;
