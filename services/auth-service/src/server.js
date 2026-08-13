const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/database');
const authRoutes = require('./routes/authRoutes');

// Load environment variables
dotenv.config();

const app = express();

// =============== Connect to MongoDB ===============
connectDB();

// =============== Middleware ===============
app.use(cors());
app.use(express.json());

// =============== Request Logger ===============
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.url}`);
  next();
});

// =============== Routes ===============
app.use('/api/auth', authRoutes);

// =============== Health Check ===============
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'Auth Service',
    timestamp: new Date().toISOString()
  });
});

// =============== 404 Handler ===============
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// =============== Error Handler ===============
app.use((err, req, res, next) => {
  console.error('❌ Error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    timestamp: new Date().toISOString()
  });
});

// =============== Start Server ===============
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🔐 Auth Service running on port ${PORT}`);
  console.log(`📡 http://localhost:${PORT}`);
  console.log(`📋 Health: http://localhost:${PORT}/health`);
});