const Candidate = require('../models/Candidate');
const cloudinary = require('cloudinary').v2;

// 1. Join Pool (Upload)
exports.joinPool = async (req, res) => {
  try {
    const { role, category } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Please upload a CV" });
    }

    const newCandidate = new Candidate({
      role,
      category,
      // With Cloudinary, req.file.path is the full secure URL (https://...)
      resumePath: req.file.path 
    });

    await newCandidate.save();
    res.status(201).json({ success: true, message: "Application submitted to Cloud successfully!" });
  } catch (error) {
    console.error("Pool Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 2. Get All Applications
exports.getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ appliedAt: -1 });
    res.status(200).json({ success: true, candidates });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching data" });
  }
};

// 3. Delete Candidate (Database + Cloudinary)
exports.deleteCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    const candidate = await Candidate.findById(id);

    if (!candidate) {
      return res.status(404).json({ success: false, message: "Candidate not found" });
    }

    // --- CLOUDINARY DELETE LOGIC ---
    // Extract Public ID from the URL: https://res.cloudinary.com/.../folder/public_id.pdf
    // This logic finds the part between 'folder_name/' and the file extension
    try {
      const urlParts = candidate.resumePath.split('/');
      const fileNameWithExtension = urlParts[urlParts.length - 1];
      const publicId = `candidate_resumes/${fileNameWithExtension.split('.')[0]}`;

      // Use 'raw' because we uploaded PDFs as 'raw' in the routes
      await cloudinary.uploader.destroy(publicId, { resource_type: 'raw' });
    } catch (cloudErr) {
      console.error("Cloudinary Deletion Warning:", cloudErr);
      // We continue anyway to ensure the DB record is cleaned up
    }

    // Delete record from Database
    await Candidate.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "Application deleted from Cloud and DB" });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ success: false, message: "Server error during deletion" });
  }
};