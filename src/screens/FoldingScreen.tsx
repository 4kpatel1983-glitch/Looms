import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Karigar, Machine, TakaEntryLine } from '../types/loom';

interface FoldingProps {
  machines: Machine[];
  karigars: Karigar[];
  onSaveTaka: (machineId: string, lines: TakaEntryLine[]) => void;
}

export const FoldingScreen: React.FC<FoldingProps> = ({ machines, karigars, onSaveTaka }) => {
  const [selectedMachineId, setSelectedMachineId] = useState<string>(machines[0].id);
  const [selectedKarigarId, setSelectedKarigarId] = useState<string>(machines[0].karigarIds[0]);
  const [digits, setDigits] = useState<string>('');
  const [draftLines, setDraftLines] = useState<TakaEntryLine[]>([]);
  const [toast, setToast] = useState<string>('');

  const activeMachine = machines.find((m) => m.id === selectedMachineId) || machines[0];
  const machineKarigars = karigars.filter((k) => activeMachine.karigarIds.includes(k.id));

  const selectMachine = (m: Machine) => {
    setSelectedMachineId(m.id);
    setSelectedKarigarId(m.karigarIds[0]);
    setDraftLines([]);
    setDigits('');
  };

  const addMeterEntry = () => {
    const mtr = parseFloat(digits);
    if (!mtr || mtr <= 0) return;
    const k = karigars.find((x) => x.id === selectedKarigarId);
    if (!k) return;

    setDraftLines((prev) => {
      const existing = prev.find((l) => l.karigarId === k.id);
      if (existing) {
        return prev.map((l) => (l.karigarId === k.id ? { ...l, meters: l.meters + mtr } : l));
      }
      return [...prev, { karigarId: k.id, karigarName: k.name, meters: mtr }];
    });

    setDigits('');
    setToast(`✅ ${k.name} માં +${mtr}m ઉમેરાયા`);
    setTimeout(() => setToast(''), 1800);
  };

  const totalDraftMeters = draftLines.reduce((sum, l) => sum + l.meters, 0);

  const handleCloseTaka = () => {
    if (draftLines.length === 0) return;
    onSaveTaka(activeMachine.id, draftLines);
    setToast(`🎉 મશીન ${activeMachine.number} નો ${totalDraftMeters}m તાકો સેવ થયો!`);
    setDraftLines([]);
    setDigits('');
    setTimeout(() => setToast(''), 2500);
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {toast ? <View style={styles.toast}><Text style={styles.toastText}>{toast}</Text></View> : null}

      <Text style={styles.label}>૧. મશીન પસંદ કરો (બીમ બાકી: {activeMachine.beamRemaining}m)</Text>
      <View style={styles.chipRow}>
        {machines.map((m) => (
          <TouchableOpacity
            key={m.id}
            style={[styles.machineBtn, m.id === activeMachine.id && styles.machineActive]}
            onPress={() => selectMachine(m)}
          >
            <Text style={[styles.machineText, m.id === activeMachine.id && styles.activeText]}>
              M-{m.number}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>૨. મશીન {activeMachine.number} ના કારીગર પસંદ કરો</Text>
      <View style={styles.chipRow}>
        {machineKarigars.map((k) => {
          const added = draftLines.find((l) => l.karigarId === k.id)?.meters || 0;
          return (
            <TouchableOpacity
              key={k.id}
              style={[styles.karigarBtn, k.id === selectedKarigarId && styles.karigarActive]}
              onPress={() => setSelectedKarigarId(k.id)}
            >
              <Text style={styles.karigarText}>{k.name}</Text>
              {added > 0 ? <Text style={styles.addedTag}>+{added}m</Text> : null}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Display + Add */}
      <View style={styles.displayRow}>
        <View style={styles.displayBox}>
          <Text style={styles.displayHint}>મીટર</Text>
          <Text style={styles.displayVal}>{digits || '0'}</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={addMeterEntry}>
          <Text style={styles.addBtnText}>+ ઉમેરો</Text>
        </TouchableOpacity>
      </View>

      {/* Giant Factory Numpad */}
      <View style={styles.numpad}>
        {keys.map((k) => (
          <TouchableOpacity
            key={k}
            style={styles.numKey}
            onPress={() => {
              if (k === 'C') setDigits('');
              else if (k === '⌫') setDigits((p) => p.slice(0, -1));
              else if (digits.length < 4) setDigits((p) => p + k);
            }}
          >
            <Text style={styles.numText}>{k}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Open Taka Running Summary */}
      <View style={styles.draftBox}>
        <Text style={styles.draftTitle}>ચાલુ તાકો (M-{activeMachine.number}) — કુલ: {totalDraftMeters}m</Text>
        {draftLines.map((l) => (
          <Text key={l.karigarId} style={styles.draftLine}>• {l.karigarName}: {l.meters} મીટર</Text>
        ))}
        <TouchableOpacity
          style={[styles.saveTakaBtn, draftLines.length === 0 && { opacity: 0.4 }]}
          disabled={draftLines.length === 0}
          onPress={handleCloseTaka}
        >
          <Text style={styles.saveTakaText}>✅ તાકો પૂરો (Save {totalDraftMeters}m)</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 14, paddingBottom: 30 },
  toast: { backgroundColor: '#059669', padding: 10, borderRadius: 10, marginBottom: 10, alignItems: 'center' },
  toastText: { color: '#FFF', fontWeight: '800', fontSize: 13 },
  label: { color: '#94A3B8', fontSize: 12, fontWeight: '700', marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  machineBtn: { backgroundColor: '#1E293B', paddingVertical: 12, paddingHorizontal: 18, borderRadius: 12 },
  machineActive: { backgroundColor: '#2563EB' },
  machineText: { color: '#CBD5E1', fontSize: 16, fontWeight: '800' },
  activeText: { color: '#FFF' },
  karigarBtn: { flex: 1, minWidth: '45%', backgroundColor: '#131A2A', padding: 14, borderRadius: 12, borderWidth: 1.5, borderColor: '#1E293B', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  karigarActive: { borderColor: '#00E676', backgroundColor: '#052E16' },
  karigarText: { color: '#FFF', fontSize: 17, fontWeight: '800' },
  addedTag: { color: '#00E676', fontSize: 14, fontWeight: '800' },
  displayRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  displayBox: { flex: 1, backgroundColor: '#131A2A', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 10, borderWidth: 1, borderColor: '#334155', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  displayHint: { color: '#64748B', fontSize: 13, fontWeight: '700' },
  displayVal: { color: '#FFF', fontSize: 30, fontWeight: '900' },
  addBtn: { backgroundColor: '#059669', borderRadius: 12, paddingHorizontal: 22, justifyContent: 'center' },
  addBtnText: { color: '#FFF', fontSize: 17, fontWeight: '800' },
  numpad: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  numKey: { width: '31.5%', backgroundColor: '#1E293B', paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  numText: { color: '#FFF', fontSize: 22, fontWeight: '800' },
  draftBox: { backgroundColor: '#131A2A', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#1E293B' },
  draftTitle: { color: '#F8FAFC', fontSize: 15, fontWeight: '800', marginBottom: 6 },
  draftLine: { color: '#CBD5E1', fontSize: 13, marginBottom: 3 },
  saveTakaBtn: { backgroundColor: '#2563EB', borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 10 },
  saveTakaText: { color: '#FFF', fontSize: 15, fontWeight: '800' },
});
