require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { connectDB } = require('./config/db');
const { setUseMockData } = require('./config/store');
const trafficRoutes = require('./routes/traffic');
const parkingRoutes = require('./routes/parking');
const recommendationRoutes = require('./routes/recommendation');
const analyticsRoutes = require('./routes/analytics');

const app = express();
const PORT = process.env.PORT || 3000;

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 120,
  message: { success: false, error: 'Too many requests' },
});
app.use(limiter);
app.use(cors());
app.use(express.json());

app.use('/api/traffic', trafficRoutes);
app.use('/api/parking', parkingRoutes);
app.use('/api/recommendation', recommendationRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/health', (req, res) => {
  res.json({ success: true, status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error',
  });
});

async function start() {
  const connected = await connectDB();
  if (!connected) {
    setUseMockData(true);
    console.log('Running without MongoDB — using in-memory mock data. Start MongoDB and restart to use the database.');
  }
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

start();
