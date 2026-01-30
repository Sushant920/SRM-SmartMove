const mongoose = require('mongoose');

const parkingStatusSchema = new mongoose.Schema({
  zoneId: { type: String, required: true, unique: true, index: true },
  zoneName: { type: String, required: true },
  totalSlots: { type: Number, required: true },
  occupiedSlots: { type: Number, required: true },
  availableSlots: { type: Number, required: true },
  lastUpdated: { type: Date, default: Date.now },
});

module.exports = mongoose.model('ParkingStatus', parkingStatusSchema);
