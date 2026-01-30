const express = require('express');
const GateTraffic = require('../models/GateTraffic');
const ParkingStatus = require('../models/ParkingStatus');
const { isUsingMockData, mockRecommendation } = require('../config/store');

const router = express.Router();

const CONGESTION_ORDER = { LOW: 0, MODERATE: 1, HIGH: 2 };

router.get('/', async (req, res, next) => {
  try {
    if (isUsingMockData()) return res.json({ success: true, data: mockRecommendation });
    const [latestTraffic, parkingZones] = await Promise.all([
      GateTraffic.aggregate([
        { $sort: { timestamp: -1 } },
        { $group: { _id: { gateId: '$gateId', direction: '$direction' }, doc: { $first: '$$ROOT' } } },
        { $replaceRoot: { newRoot: '$doc' } },
      ]),
      ParkingStatus.find().lean(),
    ]);

    const gateScores = latestTraffic
      .filter((t) => t.direction === 'IN')
      .map((t) => ({
        gateId: t.gateId,
        vehicleCount: t.vehicleCount,
        congestionLevel: t.congestionLevel,
        score: CONGESTION_ORDER[t.congestionLevel] * 1000 + t.vehicleCount,
      }))
      .sort((a, b) => a.score - b.score);

    const bestGate = gateScores[0]
      ? {
          gateId: gateScores[0].gateId,
          congestionLevel: gateScores[0].congestionLevel,
          vehicleCount: gateScores[0].vehicleCount,
        }
      : null;

    const zonesWithSlots = parkingZones
      .filter((z) => z.availableSlots > 0)
      .map((z) => ({
        ...z,
        occupancyPct: (z.occupiedSlots / z.totalSlots) * 100,
      }))
      .sort((a, b) => a.occupancyPct - b.occupancyPct);

    const bestParking = zonesWithSlots[0] || null;

    res.json({
      success: true,
      data: {
        bestGate,
        bestParking: bestParking
          ? {
              zoneId: bestParking.zoneId,
              zoneName: bestParking.zoneName,
              availableSlots: bestParking.availableSlots,
              totalSlots: bestParking.totalSlots,
              occupancyPct: Math.round(bestParking.occupancyPct),
            }
          : null,
        allGates: gateScores,
        allParking: zonesWithSlots,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
