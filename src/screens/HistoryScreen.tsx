import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CompletedTaka } from '../types/loom';

export const HistoryScreen: React.FC<{ takas: CompletedTaka[] }> = ({ takas }) => (
  <ScrollView contentContainerStyle={styles.scroll}>
    <Text style={styles.heading}>સેવ થયેલા તાકા હિસ્ટ્રી</Text>
    {takas.length === 0 ? (
      <Text style={styles.empty}>હજુ સુધી કોઈ તાકો સેવ થયો નથી. "તાકા એન્ટ્રી" માંથી પહેલો તાકો સેવ કરો.</Text>
    ) : (
      takas.map((t) => (
        <View key={t.id} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.title}>મશીન #{t.machineNumber}</Text>
            <Text style={styles.total}>{t.totalMeters} મીટર</Text>
          </View>
          <Text style={styles.time}>{t.createdAt}</Text>
          {t.lines.map((l) => (
            <Text key={l.karigarId} style={styles.line}>• {l.karigarName}: {l.meters}m</Text>
          ))}
        </View>
      ))
    )}
  </ScrollView>
);

const styles = StyleSheet.create({
  scroll: { padding: 14 },
  heading: { color: '#FFF', fontSize: 18, fontWeight: '800', marginBottom: 12 },
  empty: { color: '#64748B', fontSize: 13, marginTop: 20, textAlign: 'center' },
  card: { backgroundColor: '#131A2A', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#1E293B' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { color: '#FFF', fontSize: 15, fontWeight: '800' },
  total: { color: '#00E676', fontSize: 15, fontWeight: '800' },
  time: { color: '#64748B', fontSize: 11, marginVertical: 4 },
  line: { color: '#CBD5E1', fontSize: 13 },
});
