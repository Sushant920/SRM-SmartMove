// When MongoDB is unavailable, routes use mock data from here.
let useMockData = false;
function setUseMockData(value) {
  useMockData = value;
}
function isUsingMockData() {
  return useMockData;
}

const mockGates = [
  { gateId: 'arch_gate', direction: 'IN', vehicleCount: 320, congestionLevel: 'HIGH', timestamp: new Date() },
  { gateId: 'arch_gate', direction: 'OUT', vehicleCount: 280, congestionLevel: 'MODERATE', timestamp: new Date() },
  { gateId: 'chola_statue_gate', direction: 'IN', vehicleCount: 140, congestionLevel: 'LOW', timestamp: new Date() },
  { gateId: 'chola_statue_gate', direction: 'OUT', vehicleCount: 120, congestionLevel: 'LOW', timestamp: new Date() },
  { gateId: 'vallamai_main_gate', direction: 'IN', vehicleCount: 95, congestionLevel: 'LOW', timestamp: new Date() },
  { gateId: 'vallamai_main_gate', direction: 'OUT', vehicleCount: 88, congestionLevel: 'LOW', timestamp: new Date() },
];

const mockParking = [
  { zoneId: 'main_parking_A', zoneName: 'Main Parking A', totalSlots: 200, occupiedSlots: 172, availableSlots: 28, lastUpdated: new Date() },
  { zoneId: 'main_parking_B', zoneName: 'Main Parking B', totalSlots: 150, occupiedSlots: 89, availableSlots: 61, lastUpdated: new Date() },
  { zoneId: 'bike_parking_1', zoneName: 'Bike Parking 1', totalSlots: 80, occupiedSlots: 45, availableSlots: 35, lastUpdated: new Date() },
  { zoneId: 'bike_parking_2', zoneName: 'Bike Parking 2', totalSlots: 60, occupiedSlots: 58, availableSlots: 2, lastUpdated: new Date() },
  { zoneId: 'guest_parking', zoneName: 'Guest Parking', totalSlots: 40, occupiedSlots: 12, availableSlots: 28, lastUpdated: new Date() },
];

const CONGESTION_ORDER = { LOW: 0, MODERATE: 1, HIGH: 2 };
const gateScores = mockGates
  .filter((t) => t.direction === 'IN')
  .map((t) => ({
    gateId: t.gateId,
    vehicleCount: t.vehicleCount,
    congestionLevel: t.congestionLevel,
    score: CONGESTION_ORDER[t.congestionLevel] * 1000 + t.vehicleCount,
  }))
  .sort((a, b) => a.score - b.score);
const bestGate = gateScores[0] ? { gateId: gateScores[0].gateId, congestionLevel: gateScores[0].congestionLevel, vehicleCount: gateScores[0].vehicleCount } : null;
const zonesWithSlots = mockParking
  .filter((z) => z.availableSlots > 0)
  .map((z) => ({ ...z, occupancyPct: (z.occupiedSlots / z.totalSlots) * 100 }))
  .sort((a, b) => a.occupancyPct - b.occupancyPct);
const bestParking = zonesWithSlots[0]
  ? {
      zoneId: zonesWithSlots[0].zoneId,
      zoneName: zonesWithSlots[0].zoneName,
      availableSlots: zonesWithSlots[0].availableSlots,
      totalSlots: zonesWithSlots[0].totalSlots,
      occupancyPct: Math.round(zonesWithSlots[0].occupancyPct),
    }
  : null;

const mockGateComparison = [
  { gateId: 'arch_gate', totalVehicles: 4200, sharePct: 58.2 },
  { gateId: 'chola_statue_gate', totalVehicles: 1800, sharePct: 24.9 },
  { gateId: 'vallamai_main_gate', totalVehicles: 1220, sharePct: 16.9 },
];

module.exports = {
  setUseMockData,
  isUsingMockData,
  mockGates,
  mockParking,
  mockRecommendation: { bestGate, bestParking, allGates: gateScores, allParking: zonesWithSlots },
  mockGateComparison,
  mockTrends: [],
  mockPeaks: gateScores.slice(0, 5).map((g, i) => ({
    _id: { gateId: g.gateId, date: new Date().toISOString().slice(0, 10), hour: 9, minute: 30 },
    vehicleCount: 400 + i * 50,
  })),
};
