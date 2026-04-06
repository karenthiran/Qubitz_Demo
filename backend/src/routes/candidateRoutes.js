const express = require('express');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

const { joinPool, getAllCandidates, deleteCandidate } = require('../controllers/candidateController');

// 1. Cloudinary Credentials
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// 2. Setup Cloudinary Storage for Multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'candidate_resumes',
    // Use 'raw' to allow browser viewing
    resource_type: 'raw', 
    // CHANGE: Explicitly set format to pdf
    format: 'pdf', 
   
    public_id: (req, file) => {
      const fileName = file.originalname.split('.')[0];
      return `${Date.now()}-${fileName}`;
    },
  },
});

const upload = multer({ 
  storage,
  limits: { fileSize: 4 * 1024 * 1024 } // Stay under Vercel's 4.5MB limit
});

// Routes
router.post('/join-pool', upload.single('resume'), joinPool); 
router.get('/all', getAllCandidates); 
router.delete('/:id', deleteCandidate); 

module.exports = router;