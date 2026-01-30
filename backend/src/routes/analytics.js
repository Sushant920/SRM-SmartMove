const express = require('express');
const GateTraffic = require('../models/GateTraffic');
const { isUsingMockData, mockTrends, mockPeaks, mockGateComparison } = require('../config/store');

const router = express.Router();

router.get('/trends', async (req, res, next) => {
  try {
    if (isUsingMockData()) return res.json({ success: true, data: mockTrends });
    const since = new Date();
    since.setHours(since.getHours() - 24);
    const trends = await GateTraffic.aggregate([
      { $match: { timestamp: { $gte: since } } },
      {
        $group: {
          _id: { gateId: '$gateId', direction: '$direction', hour: { $hour: '$timestamp' } },
          totalVehicles: { $sum: '$vehicleCount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.hour': 1 } },
    ]);
    res.json({ success: true, data: trends });
  } catch (err) {
    next(err);
  }
});

router.get('/peaks', async (req, res, next) => {
  try {
    if (isUsingMockData()) return res.json({ success: true, data: mockPeaks });
    const since = new Date();
    since.setDate(since.getDate() - 7);
    const peaks = await GateTraffic.aggregate([
      { $match: { timestamp: { $gte: since } } },
      {
        $group: {
          _id: {
            gateId: '$gateId',
            date: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
            hour: { $hour: '$timestamp' },
            minute: { $minute: '$timestamp' },
          },
          vehicleCount: { $sum: '$vehicleCount' },
        },
      },
      { $sort: { vehicleCount: -1 } },
      { $limit: 20 },
    ]);
    res.json({ success: true, data: peaks });
  } catch (err) {
    next(err);
  }
});

router.get('/gate-comparison', async (req, res, next) => {
  try {
    if (isUsingMockData()) return res.json({ success: true, data: mockGateComparison });
    const since = new Date();
    since.setHours(since.getHours() - 24);
    const comparison = await GateTraffic.aggregate([
      { $match: { timestamp: { $gte: since }, direction: 'IN' } },
      { $group: { _id: '$gateId', totalVehicles: { $sum: '$vehicleCount' } } },
      { $group: { _id: null, total: { $sum: '$totalVehicles' }, gates: { $push: { gateId: '$_id', totalVehicles: '$totalVehicles' } } } },
      {
        $project: {
          gates: {
            $map: {
              input: '$gates',
              as: 'g',
              in: {
                gateId: '$$g.gateId',
                totalVehicles: '$$g.totalVehicles',
                sharePct: { $round: [{ $multiply: [{ $divide: ['$$g.totalVehicles', '$total'] }, 100] }, 1] },
              },
            },
          },
        },
      },
    ]);
    const data = comparison[0] ? comparison[0].gates : [];
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
