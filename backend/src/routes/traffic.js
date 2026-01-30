const express = require('express');
const GateTraffic = require('../models/GateTraffic');
const { isUsingMockData, mockGates } = require('../config/store');

const router = express.Router();

router.get('/gates', async (req, res, next) => {
  try {
    if (isUsingMockData()) return res.json({ success: true, data: mockGates });
    const latest = await GateTraffic.aggregate([
      { $sort: { timestamp: -1 } },
      { $group: { _id: { gateId: '$gateId', direction: '$direction' }, doc: { $first: '$$ROOT' } } },
      { $replaceRoot: { newRoot: '$doc' } },
      { $sort: { gateId: 1, direction: 1 } },
    ]);
    res.json({ success: true, data: latest });
  } catch (err) {
    next(err);
  }
});

router.get('/gates/:gateId', async (req, res, next) => {
  try {
    if (isUsingMockData()) {
      const docs = mockGates.filter((g) => g.gateId === req.params.gateId);
      return res.json({ success: true, data: docs });
    }
    const { gateId } = req.params;
    const docs = await GateTraffic.find({ gateId }).sort({ timestamp: -1 }).limit(50).lean();
    res.json({ success: true, data: docs });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
