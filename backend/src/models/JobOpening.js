const mongoose = require('mongoose');

const JobOpeningSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  qualifications: { type: String, required: true },
  responsibilities: { type: String, required: true },
  workingType: { type: String, enum: ['Remote', 'On-Site'], default: 'Remote' },
  postedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('JobOpening', JobOpeningSchema);