import api from '../config/api';

export async function getGates() {
  const { data } = await api.get('/api/traffic/gates');
  return data.data;
}

export async function getGateById(gateId) {
  const { data } = await api.get(`/api/traffic/gates/${encodeURIComponent(gateId)}`);
  return data.data;
}
