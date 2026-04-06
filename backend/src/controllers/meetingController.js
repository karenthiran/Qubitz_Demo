const nodemailer = require('nodemailer');
const Meeting = require('../models/Meeting');

// 1. Schedule a New Meeting
exports.scheduleMeeting = async (req, res) => {
  try {
    const { name, email, phone, service, date, startTime, endTime, timezone } = req.body;

    // Save to MongoDB
    const newMeeting = await Meeting.create({
      name,
      email,
      phone,
      service,
      date,
      startTime,
      endTime,
      timezone
      // status defaults to 'pending' via the Model
    });

    // Setup Email Transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS  
      }
    });

    // Compose Email
    const mailOptions = {
      from: `"Meeting Scheduler" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVE_EMAIL, 
      subject: `📅 New Meeting Request: ${service} from ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; padding: 20px; border-radius: 15px; color: #333;">
          <h2 style="color: #2563eb; text-align: center;">New Meeting Details</h2>
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 10px; border-left: 4px solid #2563eb;">
            <p><strong>DB Reference ID:</strong> <span style="color: #666;">${newMeeting._id}</span></p>
            <p><strong>Client Name:</strong> ${name}</p>
            <p><strong>Client Email:</strong> <a href="mailto:${email}" style="color: #2563eb;">${email}</a></p>
            <p><strong>Contact Number:</strong> <a href="tel:${phone}" style="color: #2563eb;">${phone}</a></p> 
            <p><strong>Service:</strong> ${service}</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 15px 0;">
            <p><strong>Scheduled Date:</strong> ${new Date(date).toDateString()}</p>
            <p><strong>Time Slot:</strong> ${startTime} - ${endTime}</p>
            <p><strong>Timezone:</strong> ${timezone}</p>
          </div>
          <p style="font-size: 12px; color: #999; text-align: center; margin-top: 20px;">
            This is an automated notification from your website scheduler.
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    res.status(201).json({ 
      success: true, 
      message: "Meeting saved and email sent!",
      data: newMeeting 
    });
    
  } catch (error) {
    console.error("Schedule Meeting Error:", error);
    res.status(500).json({ 
      success: false, 
      message: error.message || "Failed to process meeting request." 
    });
  }
};

// 2. Update Meeting Status (FIXED LOGIC)
exports.updateMeetingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    // Convert to lowercase to match the Model Enum ('pending', 'progress', 'finished')
    const normalizedStatus = status.toLowerCase();

    const updated = await Meeting.findByIdAndUpdate(
      id, 
      { status: normalizedStatus }, 
      { 
        new: true,           // Return the updated document
        runValidators: true  // CRITICAL: This forces Mongoose to check the enum list
      }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Meeting not found" });
    }

    res.json({ success: true, data: updated });
  } catch (err) {
    console.error("Update Status Error:", err);
    res.status(500).json({ 
      success: false, 
      message: err.message || "Failed to update status." 
    });
  }
};

// 3. Delete Meeting
exports.deleteMeeting = async (req, res) => {
  try {
    const deleted = await Meeting.findByIdAndDelete(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Meeting already deleted or not found" });
    }

    res.json({ success: true, message: "Meeting deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};