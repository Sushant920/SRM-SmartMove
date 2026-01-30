import React from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet } from 'react-native';
import { useAppState } from '../context/AppState';
import Card from '../components/Card';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

const GATE_NAMES = { arch_gate: 'Arch Gate', chola_statue_gate: 'Chola Statue', vallamai_main_gate: 'Vallamai Gate' };

export default function AnalyticsScreen() {
  const { trends, peaks, gateComparison, loading, error, refreshAll } = useAppState();
  const loadingAny = loading.analytics;

  if (error && !gateComparison.length && !peaks.length) return <ErrorState message={error} onRetry={refreshAll} />;
  if (loadingAny && !gateComparison.length) return <LoadingState message="Loading analytics..." />;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loadingAny} onRefresh={refreshAll} tintColor={colors.primary} />}
    >
      <Text style={styles.title}>Traffic analytics</Text>
      <Text style={styles.subtitle}>Last 24h gate comparison</Text>

      {gateComparison.length > 0 && (
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Gate share (IN traffic)</Text>
          {gateComparison.map((g) => (
            <View key={g.gateId} style={styles.row}>
              <Text style={styles.label}>{GATE_NAMES[g.gateId] || g.gateId}</Text>
              <View style={styles.barWrap}>
                <View style={[styles.bar, { width: `${g.sharePct || 0}%` }]} />
              </View>
              <Text style={styles.pct}>{g.sharePct != null ? g.sharePct.toFixed(1) : 0}%</Text>
            </View>
          ))}
        </Card>
      )}

      <Text style={styles.sectionTitle}>Peak traffic (sample)</Text>
      {peaks.slice(0, 10).map((p, i) => (
        <Card key={i} style={styles.smallCard}>
          <Text style={styles.label}>{GATE_NAMES[p._id?.gateId] || p._id?.gateId}</Text>
          <Text style={styles.caption}>{p._id?.date} — {p._id?.hour}:{String(p._id?.minute || 0).padStart(2, '0')}</Text>
          <Text style={styles.value}>{p.vehicleCount} vehicles</Text>
        </Card>
      ))}

      {trends.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Trends (by hour)</Text>
          <Card>
            <Text style={styles.caption}>Hourly aggregates — {trends.length} buckets</Text>
          </Card>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 32 },
  title: { ...typography.title, color: colors.text, marginBottom: 4 },
  subtitle: { ...typography.body, color: colors.textMuted, marginBottom: 20 },
  sectionTitle: { ...typography.subtitle, color: colors.text, marginTop: 16, marginBottom: 8 },
  card: { marginBottom: 12 },
  cardTitle: { ...typography.label, color: colors.textMuted, marginBottom: 12 },
  smallCard: { marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  label: { ...typography.body, color: colors.text, width: 110 },
  barWrap: { flex: 1, height: 8, backgroundColor: colors.border, borderRadius: 4, overflow: 'hidden' },
  bar: { height: '100%', backgroundColor: colors.primary, borderRadius: 4 },
  pct: { ...typography.caption, color: colors.textMuted, width: 40, textAlign: 'right' },
  caption: { ...typography.caption, color: colors.textMuted },
  value: { ...typography.subtitle, color: colors.primary, marginTop: 4 },
});
