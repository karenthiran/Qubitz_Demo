const express = require('express');
const router = express.Router();
const { createOpening, getAllJobs, deleteJob, updateJob } = require('../controllers/jobController');

router.post('/add', createOpening);
router.get('/all', getAllJobs);
router.delete('/:id', deleteJob);
router.put('/:id', updateJob);
module.exports = router;