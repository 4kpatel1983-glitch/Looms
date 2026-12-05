import React from 'react';
import { ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Karigar } from '../types/loom';

export const KarigarKhataScreen: React.FC<{ karigars: Karigar[] }> = ({ karigars }) => {
  const sendSlip = async (k: Karigar) => {
    const gross = Math.round(k.totalMeters * k.ratePerMeter);
    const net = gross - k.advance;
    await Share.share({
      message: `🧵 પગાર સ્લિપ — ${k.name}\n• કુલ મીટર: ${k.totalMeters}m (₹${k.ratePerMeter}/m)\n• કુલ પગાર: ₹${gross}\n• ઉપાડ બાદ: -₹${k.advance}\n• ચોખ્ખું પેમેન્ટ: ₹${net}`,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Text style={styles.heading}>કારીગર પગાર અને ઉપાડ ખાતું</Text>
      {karigars.map((k) => {
        const gross = Math.round(k.totalMeters * k.ratePerMeter);
        const net = gross - k.advance;
        return (
          <View key={k.id} style={styles.card}>
            <View style={styles.top}>
              <Text style={styles.name}>{k.name}</Text>
              <Text style={styles.net}>ચોખ્ખું: ₹{net}</Text>
            </View>
            <Text style={styles.meta}>કુલ મીટર: {k.totalMeters}m | રેટ: ₹{k.ratePerMeter}/m | ઉપાડ: ₹{k.advance}</Text>
            <TouchableOpacity style={styles.slipBtn} onPress={() => sendSlip(k)}>
              <Text style={styles.slipText}>WhatsApp માં પગાર સ્લિપ મોકલો</Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 14 },
  heading: { color: '#FFF', fontSize: 18, fontWeight: '800', marginBottom: 12 },
  card: { backgroundColor: '#131A2A', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#1E293B' },
  top: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  name: { color: '#FFF', fontSize: 17, fontWeight: '800' },
  net: { color: '#00E676', fontSize: 16, fontWeight: '800' },
  meta: { color: '#94A3B8', fontSize: 12, marginBottom: 10 },
  slipBtn: { backgroundColor: '#059669', borderRadius: 10, padding: 10, alignItems: 'center' },
  slipText: { color: '#FFF', fontSize: 13, fontWeight: '700' },
});
