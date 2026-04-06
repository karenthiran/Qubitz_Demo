const mongoose = require('mongoose');

const CandidateSchema = new mongoose.Schema({
  role: { type: String, required: true },
  category: { type: String, required: true },
  resumePath: { type: String, required: true }, // Stores the file location
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Candidate', CandidateSchema);