const express = require('express');
const router = express.Router();
const Meeting = require('../models/Meeting');
const { 
  scheduleMeeting, 
  updateMeetingStatus, 
  deleteMeeting 
} = require('../controllers/meetingController');

/**
 * @route   POST /api/meetings
 * @desc    Create a meeting and send notification email
 */
router.post('/', scheduleMeeting);

/**
 * @route   GET /api/meetings
 * @desc    Get all meetings sorted by newest first
 */
router.get('/', async (req, res) => {
  try {
    const meetings = await Meeting.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: meetings.length,
      data: meetings
    });
  } catch (error) {
    console.error("GET Meetings Error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to fetch meetings" 
    });
  }
});

/**
 * @route   PATCH /api/meetings/:id/status
 * @desc    Update meeting status (pending, progress, finished)
 */
router.patch('/:id/status', updateMeetingStatus);

/**
 * @route   DELETE /api/meetings/:id
 * @desc    Remove a meeting record
 */
router.delete('/:id', deleteMeeting);

module.exports = router;