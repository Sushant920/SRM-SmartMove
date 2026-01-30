import api from '../config/api';

export async function getRecommendations() {
  const { data } = await api.get('/api/recommendation');
  return data.data;
}
