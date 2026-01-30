import React from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet } from 'react-native';
import { useAppState } from '../context/AppState';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { colors, getCongestionColor } from '../theme/colors';
import { typography } from '../theme/typography';

const GATE_NAMES = { arch_gate: 'Arch Gate', chola_statue_gate: 'Chola Statue Gate', vallamai_main_gate: 'Vallamai Main Gate' };

export default function HomeScreen() {
  const { gates, recommendation, loading, error, refreshAll } = useAppState();
  const loadingAny = loading.gates || loading.recommendation;

  if (error && !gates.length) return <ErrorState message={error} onRetry={refreshAll} />;
  if (loadingAny && !gates.length) return <LoadingState message="Loading dashboard..." />;

  const bestGate = recommendation?.bestGate;
  const bestParking = recommendation?.bestParking;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loadingAny} onRefresh={refreshAll} tintColor={colors.primary} />}
    >
      <Text style={styles.title}>SRM SmartMove</Text>
      <Text style={styles.subtitle}>Campus traffic & parking</Text>

      {bestGate && (
        <Card style={styles.recommendCard}>
          <Text style={styles.cardTitle}>Recommended gate</Text>
          <View style={styles.gateRow}>
            <Text style={styles.gateName}>{GATE_NAMES[bestGate.gateId] || bestGate.gateId}</Text>
            <StatusBadge level={bestGate.congestionLevel} />
          </View>
          <Text style={styles.caption}>~{bestGate.vehicleCount} vehicles (IN) — faster entry</Text>
        </Card>
      )}

      <Text style={styles.sectionTitle}>Gate status</Text>
      {gates
        .filter((g) => g.direction === 'IN')
        .map((g) => (
          <Card key={`${g.gateId}-${g.direction}`} style={styles.gateCard}>
            <View style={styles.gateRow}>
              <Text style={styles.gateName}>{GATE_NAMES[g.gateId] || g.gateId}</Text>
              <StatusBadge level={g.congestionLevel} />
            </View>
            <Text style={styles.caption}>IN: {g.vehicleCount} vehicles</Text>
          </Card>
        ))}

      {bestParking && (
        <Card style={styles.recommendCard}>
          <Text style={styles.cardTitle}>Recommended parking</Text>
          <Text style={styles.gateName}>{bestParking.zoneName}</Text>
          <Text style={styles.caption}>{bestParking.availableSlots} of {bestParking.totalSlots} slots free</Text>
        </Card>
      )}

      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>Campus map</Text>
        <Text style={styles.caption}>Gate & parking zones (static view)</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 32 },
  title: { ...typography.title, color: colors.text, marginBottom: 4 },
  subtitle: { ...typography.body, color: colors.textMuted, marginBottom: 20 },
  sectionTitle: { ...typography.subtitle, color: colors.text, marginTop: 16, marginBottom: 8 },
  recommendCard: { marginBottom: 12, borderLeftWidth: 4, borderLeftColor: colors.primary },
  cardTitle: { ...typography.label, color: colors.textMuted, marginBottom: 6 },
  gateCard: { marginBottom: 8 },
  gateRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  gateName: { ...typography.subtitle, color: colors.text },
  caption: { ...typography.caption, color: colors.textMuted },
  mapPlaceholder: { marginTop: 24, padding: 24, backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  mapText: { ...typography.subtitle, color: colors.text },
});
