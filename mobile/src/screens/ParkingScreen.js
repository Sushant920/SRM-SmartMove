import React from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet } from 'react-native';
import { useAppState } from '../context/AppState';
import Card from '../components/Card';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { colors, getOccupancyColor } from '../theme/colors';
import { typography } from '../theme/typography';

export default function ParkingScreen() {
  const { parking, recommendation, loading, error, refreshAll } = useAppState();
  const loadingAny = loading.parking;

  if (error && !parking.length) return <ErrorState message={error} onRetry={refreshAll} />;
  if (loadingAny && !parking.length) return <LoadingState message="Loading parking..." />;

  const best = recommendation?.bestParking;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loadingAny} onRefresh={refreshAll} tintColor={colors.primary} />}
    >
      <Text style={styles.title}>Parking availability</Text>
      <Text style={styles.subtitle}>Real-time slots by zone</Text>

      {best && (
        <Card style={[styles.card, styles.recommendCard]}>
          <Text style={styles.badge}>Recommended</Text>
          <Text style={styles.zoneName}>{best.zoneName}</Text>
          <Text style={styles.slots}>{best.availableSlots} / {best.totalSlots} available</Text>
        </Card>
      )}

      {parking.map((z) => {
        const occColor = getOccupancyColor(z.occupiedSlots, z.totalSlots);
        const pct = z.totalSlots ? Math.round((z.occupiedSlots / z.totalSlots) * 100) : 0;
        return (
          <Card key={z.zoneId} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.zoneName}>{z.zoneName}</Text>
              <View style={[styles.occBadge, { backgroundColor: occColor + '22', borderColor: occColor }]}>
                <Text style={[styles.occText, { color: occColor }]}>{pct}% full</Text>
              </View>
            </View>
            <Text style={styles.slots}>{z.availableSlots} of {z.totalSlots} slots available</Text>
          </Card>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 32 },
  title: { ...typography.title, color: colors.text, marginBottom: 4 },
  subtitle: { ...typography.body, color: colors.textMuted, marginBottom: 20 },
  card: { marginBottom: 12 },
  recommendCard: { borderLeftWidth: 4, borderLeftColor: colors.primary },
  badge: { ...typography.label, color: colors.primary, marginBottom: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  zoneName: { ...typography.subtitle, color: colors.text },
  slots: { ...typography.caption, color: colors.textMuted },
  occBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1 },
  occText: { ...typography.label },
});
