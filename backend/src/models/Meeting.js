const mongoose = require('mongoose');

const meetingSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true 
  },
  email: { 
    type: String, 
    required: true, 
    lowercase: true,
    trim: true 
  },
  phone: { 
    type: String, 
    required: true,
    trim: true 
  },
  service: { 
    type: String, 
    required: true 
  },
  date: { 
    type: Date, 
    required: true 
  },
  startTime: { 
    type: String, 
    required: true 
  },
  endTime: { 
    type: String, 
    required: true 
  },
  timezone: { 
    type: String, 
    default: "Asia/Colombo" 
  },
  status: { 
    type: String, 
    // CRITICAL: These must be lowercase to match the .toLowerCase() logic in your routes
    enum: ['pending', 'progress', 'finished'], 
    default: "pending",
    lowercase: true, // Forces "Pending" or "PROGRESS" to become "pending" or "progress"
    trim: true
  }
}, { 
  timestamps: true // This automatically adds 'createdAt' and 'updatedAt' fields
});

module.exports = mongoose.model('Meeting', meetingSchema);