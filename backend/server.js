require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import route handlers
const authRoutes = require('./routes/authRoutes');
const herbRoutes = require('./routes/herbRoutes');
const mlRoutes = require('./routes/mlRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/api/auth', authRoutes);     // Handles /register, /login, etc.
app.use('/api/herbs', herbRoutes);    // Handles herb-related data
app.use('/api/ml', mlRoutes);         // ML predictions, image analysis, etc.

// Root route
app.get('/', (req, res) => {
  res.send('🌿 HerbAI Backend is running');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
