const Application = require("../models/Application");

const submitApplication = async (req, res) => {
  try {
    const { fullName, email, jobTitle, jobRef } = req.body;
    if (!req.file) {
      return res.status(400).json({ success: false, message: "CV is required" });
    }

    const newApplication = new Application({
      fullName, email, jobTitle, jobRef,
      cvUrl: req.file.path,
      cloudinaryId: req.file.filename
    });

    await newApplication.save();
    res.status(201).json({ success: true, message: "Application submitted successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ appliedAt: -1 });
    res.status(200).json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    // Optional: Delete from Cloudinary if you have the cloudinary config imported
    // await cloudinary.uploader.destroy(application.cloudinaryId);

    await Application.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Application deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update your exports
module.exports = {
  submitApplication,
  getApplications,
  deleteApplication // Add this here
};