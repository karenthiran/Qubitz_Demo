const dotenv = require('dotenv');
// 1. MUST RUN THIS FIRST
dotenv.config(); 

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// 2. NOW IMPORT ROUTES (They will now see the env variables)
const articleRoutes = require('./routes/articleRoutes');
const meetingRoutes = require('./routes/meetingRoutes');
const joinRoutes = require('./routes/candidateRoutes'); 
const jobOpenings = require('./routes/jobRoutes');
const eventRoutes = require("./routes/eventRoutes");
const authRoutes = require('./routes/authRoutes');
const applicationRoutes =require( "./routes/applicationRoutes");

// Connect to MongoDB
connectDB(); 

const app = express();

/* 1. MIDDLEWARE  */

// CORS:
app.use(cors({ origin: [
  'https://qubitz.solutions',
  'https://www.qubitz.solutions'
], 
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"], 
  allowedHeaders: ["Content-Type", "Authorization"]}));

// Body Parsers with limits for file uploads
app.use(express.json({ limit: '10mb' })); 
app.use(express.urlencoded({ limit: '10mb', extended: true }));

/* 2. ROUTES */
// Vercel health check route
app.get("/", (req, res) => {
  res.send("Qubitz Backend is live!");
});

app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/meetings', meetingRoutes); 
app.use('/api/candidates', joinRoutes);
app.use('/api/jobs', jobOpenings);
app.use("/api/events", eventRoutes);
app.use("/api/applications", applicationRoutes);

/* ------------------------- */
/* 3. EXPORT / STARTUP                                                        */
/* ----------------------- */

// Local Development Startup
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`✅ Local server running on http://localhost:${PORT}`);
  });
}

// Export for Vercel Serverless
module.exports = app;
