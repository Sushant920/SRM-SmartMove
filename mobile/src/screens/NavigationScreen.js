import React from 'react';
import { View, Text, ScrollView, Linking, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppState } from '../context/AppState';
import Card from '../components/Card';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

const GATE_NAMES = { arch_gate: 'Arch Gate', chola_statue_gate: 'Chola Statue Gate', vallamai_main_gate: 'Vallamai Main Gate' };

function openMaps(lat, lng, label) {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;
  Linking.openURL(url).catch(() => {});
}

export default function NavigationScreen() {
  const { recommendation } = useAppState();
  const bestGate = recommendation?.bestGate;
  const bestParking = recommendation?.bestParking;

  const gateCoords = {
    arch_gate: '12.8231,80.0446',
    chola_statue_gate: '12.8240,80.0450',
    // vallamai_main_gate uses a specific Google Maps link instead of coordinates
    vallamai_main_gate: 'MAP_URL:https://maps.app.goo.gl/GNBksa4RW5gf4Uvx7',
  };
  const parkingCoords = {
    main_parking_A: '12.8250,80.0460',
    main_parking_B: '12.8260,80.0470',
    bike_parking_1: '12.8245,80.0455',
    bike_parking_2: '12.8248,80.0460',
    // guest_parking uses a specific Google Maps link instead of coordinates
    guest_parking: 'MAP_URL:https://maps.app.goo.gl/Zsn8NdAWjcGzhXKz5',
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Gate → Parking</Text>
      <Text style={styles.subtitle}>Open in maps for directions</Text>

      {bestGate && (
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Recommended gate</Text>
          <Text style={styles.zoneName}>{GATE_NAMES[bestGate.gateId] || bestGate.gateId}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              const entry = gateCoords[bestGate.gateId];
              if (entry && entry.startsWith('MAP_URL:')) {
                const url = entry.replace('MAP_URL:', '');
                Linking.openURL(url).catch(() => {});
                return;
              }
              const coords = entry || '12.8231,80.0446';
              const [lat, lng] = coords.split(',');
              openMaps(lat, lng, GATE_NAMES[bestGate.gateId]);
            }}
          >
            <Text style={styles.buttonText}>Navigate to this gate</Text>
          </TouchableOpacity>
        </Card>
      )}

      {bestParking && (
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Recommended parking</Text>
          <Text style={styles.zoneName}>{bestParking.zoneName}</Text>
          <Text style={styles.caption}>{bestParking.availableSlots} slots available</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              const entry = parkingCoords[bestParking.zoneId];
              if (entry && entry.startsWith('MAP_URL:')) {
                const url = entry.replace('MAP_URL:', '');
                Linking.openURL(url).catch(() => {});
                return;
              }
              const coords = entry || '12.8250,80.0460';
              const [lat, lng] = coords.split(',');
              openMaps(lat, lng, bestParking.zoneName);
            }}
          >
            <Text style={styles.buttonText}>Navigate to parking</Text>
          </TouchableOpacity>
        </Card>
      )}

      <View style={styles.footer}>
        <Text style={styles.caption}>Uses Google Maps for routing. Slot-level navigation is planned for a future release.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 32 },
  title: { ...typography.title, color: colors.text, marginBottom: 4 },
  subtitle: { ...typography.body, color: colors.textMuted, marginBottom: 20 },
  card: { marginBottom: 16 },
  cardTitle: { ...typography.label, color: colors.textMuted, marginBottom: 6 },
  zoneName: { ...typography.subtitle, color: colors.text, marginBottom: 4 },
  caption: { ...typography.caption, color: colors.textMuted, marginBottom: 12 },
  button: { backgroundColor: colors.primary, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, alignSelf: 'flex-start' },
  buttonText: { ...typography.body, color: colors.background, fontWeight: '600' },
  footer: { marginTop: 24 },
});
