const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  url: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  category: { 
    type: String, 
    required: true, 
    enum: ["Case Study", "Blog Post"] 
  },
  published: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);