import api from '../config/api';

export async function getParkingZones() {
  const { data } = await api.get('/api/parking');
  return data.data;
}

export async function getParkingZoneById(zoneId) {
  const { data } = await api.get(`/api/parking/${encodeURIComponent(zoneId)}`);
  return data.data;
}
