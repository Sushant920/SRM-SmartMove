require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const GateTraffic = require('../src/models/GateTraffic');
const ParkingStatus = require('../src/models/ParkingStatus');

const GATES = [
  { id: 'arch_gate', name: 'Arch Gate' },
  { id: 'chola_statue_gate', name: 'Chola Statue Gate' },
  { id: 'vallamai_main_gate', name: 'Vallamai Main Gate' },
];

const PARKING_ZONES = [
  { zoneId: 'main_parking_A', zoneName: 'Main Parking A', totalSlots: 200, occupiedSlots: 172 },
  { zoneId: 'main_parking_B', zoneName: 'Main Parking B', totalSlots: 150, occupiedSlots: 89 },
  { zoneId: 'bike_parking_1', zoneName: 'Bike Parking 1', totalSlots: 80, occupiedSlots: 45 },
  { zoneId: 'bike_parking_2', zoneName: 'Bike Parking 2', totalSlots: 60, occupiedSlots: 58 },
  { zoneId: 'guest_parking', zoneName: 'Guest Parking', totalSlots: 40, occupiedSlots: 12 },
];

function congestion(vehicleCount) {
  if (vehicleCount < 150) return 'LOW';
  if (vehicleCount < 350) return 'MODERATE';
  return 'HIGH';
}

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/srm_smartmove';
  try {
    await mongoose.connect(uri);
  } catch (err) {
    console.warn(
      'Could not connect to MongoDB for seeding. Skipping seed. Backend can still run with in-memory mock data.',
      err.message,
    );
    return;
  }
  await GateTraffic.deleteMany({});
  await ParkingStatus.deleteMany({});

  const now = new Date();
  const trafficDocs = [];
  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const base = new Date(now);
    base.setDate(base.getDate() - dayOffset);
    for (let h = 6; h <= 22; h++) {
      for (const gate of GATES) {
        const isArch = gate.id === 'arch_gate';
        const peak = (h >= 8 && h <= 10) || (h >= 16 && h <= 18);
        const inCount = Math.floor((isArch ? 280 : 120) * (peak ? 1.4 : 0.8) + Math.random() * 80);
        const outCount = Math.floor(inCount * (0.7 + Math.random() * 0.4));
        const ts = new Date(base);
        ts.setHours(h, 30, 0, 0);
        trafficDocs.push(
          { gateId: gate.id, direction: 'IN', vehicleCount: inCount, congestionLevel: congestion(inCount), timestamp: ts },
          { gateId: gate.id, direction: 'OUT', vehicleCount: outCount, congestionLevel: congestion(outCount), timestamp: ts },
        );
      }
    }
  }
  await GateTraffic.insertMany(trafficDocs);

  const parkingDocs = PARKING_ZONES.map((z) => ({
    zoneId: z.zoneId,
    zoneName: z.zoneName,
    totalSlots: z.totalSlots,
    occupiedSlots: z.occupiedSlots,
    availableSlots: z.totalSlots - z.occupiedSlots,
    lastUpdated: new Date(),
  }));
  await ParkingStatus.insertMany(parkingDocs);

  console.log('Seeded:', trafficDocs.length, 'traffic docs,', parkingDocs.length, 'parking zones');
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
