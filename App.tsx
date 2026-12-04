import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompletedTaka, Karigar, Machine, TabKey, TakaEntryLine } from './src/types/loom';
import { INITIAL_KARIGARS, INITIAL_MACHINES } from './src/data/mockLooms';
import { FoldingScreen } from './src/screens/FoldingScreen';
import { KarigarKhataScreen } from './src/screens/KarigarKhataScreen';
import { HistoryScreen } from './src/screens/HistoryScreen';

export default function App() {
  const [tab, setTab] = useState<TabKey>('entry');
  const [machines, setMachines] = useState<Machine[]>(INITIAL_MACHINES);
  const [karigars, setKarigars] = useState<Karigar[]>(INITIAL_KARIGARS);
  const [takas, setTakas] = useState<CompletedTaka[]>([]);

  const handleSaveTaka = (machineId: string, lines: TakaEntryLine[]) => {
    const total = lines.reduce((s, l) => s + l.meters, 0);
    const machine = machines.find((m) => m.id === machineId);

    setMachines((prev) =>
      prev.map((m) => (m.id === machineId ? { ...m, beamRemaining: Math.max(0, m.beamRemaining - total) } : m))
    );

    setKarigars((prev) =>
      prev.map((k) => {
        const line = lines.find((l) => l.karigarId === k.id);
        return line ? { ...k, totalMeters: k.totalMeters + line.meters } : k;
      })
    );

    const newTaka: CompletedTaka = {
      id: Date.now().toString(),
      machineNumber: machine ? machine.number : '-',
      lines,
      totalMeters: total,
      createdAt: new Date().toLocaleTimeString(),
    };
    setTakas((prev) => [newTaka, ...prev]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0F19" />
      <View style={styles.topBar}>
        <Text style={styles.brand}>Loom Khata</Text>
        <Text style={styles.tag}>સુરત લૂમ્સ</Text>
      </View>

      <View style={styles.body}>
        {tab === 'entry' && <FoldingScreen machines={machines} karigars={karigars} onSaveTaka={handleSaveTaka} />}
        {tab === 'khata' && <KarigarKhataScreen karigars={karigars} />}
        {tab === 'history' && <HistoryScreen takas={takas} />}
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabBtn} onPress={() => setTab('entry')}>
          <Ionicons name="calculator" size={20} color={tab === 'entry' ? '#2563EB' : '#64748B'} />
          <Text style={[styles.tabText, { color: tab === 'entry' ? '#2563EB' : '#64748B' }]}>તાકા એન્ટ્રી</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabBtn} onPress={() => setTab('khata')}>
          <Ionicons name="people" size={20} color={tab === 'khata' ? '#2563EB' : '#64748B'} />
          <Text style={[styles.tabText, { color: tab === 'khata' ? '#2563EB' : '#64748B' }]}>કારીગર ખાતું</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabBtn} onPress={() => setTab('history')}>
          <Ionicons name="list" size={20} color={tab === 'history' ? '#2563EB' : '#64748B'} />
          <Text style={[styles.tabText, { color: tab === 'history' ? '#2563EB' : '#64748B' }]}>હિસ્ટ્રી</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F19' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#1E293B' },
  brand: { color: '#FFF', fontSize: 20, fontWeight: '900' },
  tag: { color: '#00E676', fontSize: 12, fontWeight: '700' },
  body: { flex: 1 },
  tabBar: { flexDirection: 'row', backgroundColor: '#131A2A', borderTopWidth: 1, borderTopColor: '#1E293B', paddingVertical: 8 },
  tabBtn: { flex: 1, alignItems: 'center' },
  tabText: { fontSize: 11, fontWeight: '700', marginTop: 2 },
});
