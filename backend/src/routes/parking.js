const express = require('express');
const ParkingStatus = require('../models/ParkingStatus');
const { isUsingMockData, mockParking } = require('../config/store');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    if (isUsingMockData()) return res.json({ success: true, data: mockParking });
    const zones = await ParkingStatus.find().sort({ zoneId: 1 }).lean();
    res.json({ success: true, data: zones });
  } catch (err) {
    next(err);
  }
});

router.get('/:zoneId', async (req, res, next) => {
  try {
    if (isUsingMockData()) {
      const zone = mockParking.find((z) => z.zoneId === req.params.zoneId);
      if (!zone) return res.status(404).json({ success: false, error: 'Zone not found' });
      return res.json({ success: true, data: zone });
    }
    const zone = await ParkingStatus.findOne({ zoneId: req.params.zoneId }).lean();
    if (!zone) return res.status(404).json({ success: false, error: 'Zone not found' });
    res.json({ success: true, data: zone });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
