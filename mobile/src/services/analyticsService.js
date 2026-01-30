import api from '../config/api';

export async function getTrends() {
  const { data } = await api.get('/api/analytics/trends');
  return data.data;
}

export async function getPeaks() {
  const { data } = await api.get('/api/analytics/peaks');
  return data.data;
}

export async function getGateComparison() {
  const { data } = await api.get('/api/analytics/gate-comparison');
  return data.data;
}
