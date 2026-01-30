// Design §11: Green = Low/Available, Yellow = Moderate, Red = Congested/Full
export const colors = {
  background: '#0d1117',
  surface: '#161b22',
  border: '#30363d',
  text: '#c9d1d9',
  textMuted: '#8b949e',
  primary: '#58a6ff',
  low: '#3fb950',
  moderate: '#d29922',
  high: '#f85149',
  white: '#ffffff',
};

export const getCongestionColor = (level) => {
  if (!level) return colors.textMuted;
  const l = String(level).toUpperCase();
  if (l === 'LOW') return colors.low;
  if (l === 'MODERATE') return colors.moderate;
  if (l === 'HIGH') return colors.high;
  return colors.textMuted;
};

export const getOccupancyColor = (occupiedSlots, totalSlots) => {
  if (!totalSlots) return colors.textMuted;
  const pct = (occupiedSlots / totalSlots) * 100;
  if (pct < 60) return colors.low;
  if (pct < 85) return colors.moderate;
  return colors.high;
};
