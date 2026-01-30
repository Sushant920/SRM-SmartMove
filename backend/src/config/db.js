const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/srm_smartmove';
  let retries = 3;
  while (retries > 0) {
    try {
      await mongoose.connect(uri);
      console.log('MongoDB connected');
      return true;
    } catch (err) {
      retries -= 1;
      console.warn(`MongoDB connection failed, retries left: ${retries}`, err.message);
      if (retries === 0) return false;
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
  return false;
};

module.exports = { connectDB };
