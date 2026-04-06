const JobOpening = require('../models/JobOpening');

// POST a new job opening
exports.createOpening = async (req, res) => {
  try {
    const newJob = new JobOpening(req.body);
    await newJob.save();
    res.status(201).json({ success: true, message: "Job posted successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// GET all jobs
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await JobOpening.find().sort({ postedAt: -1 });
    res.status(200).json({ success: true, jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE an existing job
exports.updateJob = async (req, res) => {
  try {
    const updatedJob = await JobOpening.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true } // Returns the updated document
    );
    res.status(200).json({ success: true, job: updatedJob });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE a job
exports.deleteJob = async (req, res) => {
  try {
    await JobOpening.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Job deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};