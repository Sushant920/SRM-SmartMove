const mongoose = require('mongoose');

const gateTrafficSchema = new mongoose.Schema({
  gateId: { type: String, required: true, index: true },
  direction: { type: String, enum: ['IN', 'OUT'], required: true },
  vehicleCount: { type: Number, required: true },
  congestionLevel: { type: String, enum: ['LOW', 'MODERATE', 'HIGH'], required: true },
  timestamp: { type: Date, default: Date.now, index: true },
});

gateTrafficSchema.index({ gateId: 1, timestamp: -1 });

module.exports = mongoose.model('GateTraffic', gateTrafficSchema);
