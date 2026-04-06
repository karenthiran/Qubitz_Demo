const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: Date, required: true },
  description: { type: String, required: true },
  highlights: [String], // Array of strings for your dynamic highlights
  images: [String],     // Array of URL strings
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);