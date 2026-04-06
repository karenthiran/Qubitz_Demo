const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  jobTitle: { type: String, required: true },
  jobRef: { type: String, required: true },
  cvUrl: { type: String, required: true }, // URL from Cloudinary
  cloudinaryId: { type: String, required: true }, // For deleting later if needed
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Application", applicationSchema);