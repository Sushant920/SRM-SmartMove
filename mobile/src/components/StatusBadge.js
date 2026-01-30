import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getCongestionColor } from '../theme/colors';
import { typography } from '../theme/typography';

export default function StatusBadge({ level, label }) {
  const color = getCongestionColor(level);
  return (
    <View style={[styles.badge, { backgroundColor: color + '22', borderColor: color }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.text, { color }]}>{label || level || '—'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  text: { ...typography.label, textTransform: 'capitalize' },
});
