const mongoose = require('mongoose');

const connectDB = async () => {
  // If already connected, don't try to connect again (Optimization for Serverless)
  if (mongoose.connection.readyState >= 1) return;

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // Wait only 5 seconds before failing
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    // DO NOT use process.exit(1) here on Vercel
    throw error; // Let the caller (index.js) handle it
  }
};

module.exports = connectDB;