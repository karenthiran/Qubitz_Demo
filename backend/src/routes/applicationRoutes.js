const express = require('express');
const { upload } = require("../config/cloudinary");
const { 
  submitApplication, 
  getApplications, 
  deleteApplication 
} = require("../controllers/applicationController");

const router = express.Router();



router.post("/apply", upload.single("cv"), submitApplication);
router.get("/all", getApplications);
router.delete("/:id", deleteApplication); // New DELETE route

module.exports = router;

module.exports = router;