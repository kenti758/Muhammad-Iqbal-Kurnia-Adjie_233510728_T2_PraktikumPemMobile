import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { categoryLabel, DAYS, DayName, weeklySchedule } from '../data/plannerData';

export default function ScheduleScreen() {
  const [selectedDay, setSelectedDay] = useState<DayName>('Selasa');
  const [reminders, setReminders] = useState<string[]>([]);

  const agenda = useMemo(
    () => weeklySchedule.filter((item) => item.day === selectedDay),
    [selectedDay]
  );

  function toggleReminder(id: string) {
    setReminders((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>PENGATURAN WAKTU KULIAH</Text>
        <Text style={styles.title}>Agenda Mingguan</Text>
        <Text style={styles.subtitle}>
          Pilih hari untuk melihat urutan kelas, lokasi, dan pengingat belajar.
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayTabs}>
          {DAYS.map((day) => {
            const active = selectedDay === day;
            const count = weeklySchedule.filter((item) => item.day === day).length;
            return (
              <Pressable
                key={day}
                onPress={() => setSelectedDay(day)}
                style={({ pressed }) => [styles.dayTab, active && styles.dayTabActive, pressed && styles.pressed]}>
                <Text style={[styles.dayName, active && styles.dayNameActive]}>{day}</Text>
                <Text style={[styles.dayCount, active && styles.dayCountActive]}>{count} kelas</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.summaryBox}>
          <View>
            <Text style={styles.summaryDay}>{selectedDay}</Text>
            <Text style={styles.summaryText}>{agenda.length} sesi perkuliahan terjadwal</Text>
          </View>
          <Text style={styles.summaryNumber}>{agenda.length}</Text>
        </View>

        <View style={styles.timeline}>
          {agenda.map((item, index) => {
            const reminderOn = reminders.includes(item.id);
            return (
              <View key={item.id} style={styles.timelineRow}>
                <View style={styles.timeColumn}>
                  <Text style={styles.startTime}>{item.start}</Text>
                  <Text style={styles.endTime}>{item.end}</Text>
                  {index < agenda.length - 1 && <View style={styles.timeLine} />}
                </View>
                <View style={styles.sessionCard}>
                  <View style={styles.sessionHeader}>
                    <View style={styles.categoryChip}>
                      <Text style={styles.categoryText}>{categoryLabel[item.category]}</Text>
                    </View>
                    <Text style={styles.modeText}>{item.mode}</Text>
                  </View>
                  <Text style={styles.course}>{item.course}</Text>
                  <Text style={styles.code}>{item.code} · {item.lecturer}</Text>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>⌖</Text>
                    <Text style={styles.detailText}>{item.room}</Text>
                  </View>
                  <Pressable
                    onPress={() => toggleReminder(item.id)}
                    style={({ pressed }) => [styles.reminderButton, reminderOn && styles.reminderButtonOn, pressed && styles.pressed]}>
                    <Text style={[styles.reminderText, reminderOn && styles.reminderTextOn]}>
                      {reminderOn ? '✓ Pengingat aktif' : '+ Set pengingat'}
                    </Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>Catatan demonstrasi</Text>
          <Text style={styles.noteText}>
            Tombol pengingat dapat diaktifkan atau dinonaktifkan untuk memperlihatkan interaksi state pada aplikasi React Native.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F7F2' },
  content: { padding: 20, paddingBottom: 38 },
  eyebrow: { color: '#2A7B65', fontSize: 10, fontWeight: '900', letterSpacing: 1.05 },
  title: { marginTop: 9, color: '#1C2D28', fontSize: 29, fontWeight: '800' },
  subtitle: { marginTop: 8, color: '#6E7A73', fontSize: 13, lineHeight: 20 },
  dayTabs: { gap: 10, paddingTop: 22, paddingBottom: 4 },
  dayTab: { minWidth: 78, paddingVertical: 12, paddingHorizontal: 12, borderRadius: 16, alignItems: 'center', backgroundColor: '#EBEEE9' },
  dayTabActive: { backgroundColor: '#1F5A44' },
  dayName: { color: '#45564E', fontSize: 12, fontWeight: '800' },
  dayNameActive: { color: '#FFFFFF' },
  dayCount: { marginTop: 3, color: '#87938B', fontSize: 9, fontWeight: '700' },
  dayCountActive: { color: '#D4ECDD' },
  summaryBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, padding: 17, borderRadius: 18, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9ECE5' },
  summaryDay: { color: '#1C2D28', fontSize: 17, fontWeight: '800' },
  summaryText: { marginTop: 4, color: '#748078', fontSize: 11 },
  summaryNumber: { color: '#2A7B65', fontSize: 30, fontWeight: '900' },
  timeline: { marginTop: 24 },
  timelineRow: { flexDirection: 'row', minHeight: 180 },
  timeColumn: { width: 61, alignItems: 'flex-start' },
  startTime: { color: '#2A7B65', fontSize: 12, fontWeight: '900' },
  endTime: { marginTop: 3, color: '#89948D', fontSize: 10, fontWeight: '700' },
  timeLine: { width: 1, flex: 1, marginLeft: 18, marginTop: 9, backgroundColor: '#CBD6CF' },
  sessionCard: { flex: 1, alignSelf: 'flex-start', marginBottom: 14, padding: 16, borderRadius: 18, borderWidth: 1, borderColor: '#E5EAE5', backgroundColor: '#FFFFFF' },
  sessionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  categoryChip: { paddingVertical: 5, paddingHorizontal: 8, borderRadius: 8, backgroundColor: '#EFF6F1' },
  categoryText: { color: '#2A7B65', fontSize: 9, fontWeight: '900' },
  modeText: { color: '#B06A16', fontSize: 10, fontWeight: '800' },
  course: { marginTop: 14, color: '#1C2D28', fontSize: 16, fontWeight: '800' },
  code: { marginTop: 5, color: '#738078', fontSize: 11, lineHeight: 17 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  detailIcon: { color: '#E08E32', fontSize: 15 },
  detailText: { marginLeft: 6, color: '#526059', fontSize: 12, fontWeight: '700' },
  reminderButton: { alignSelf: 'flex-start', marginTop: 15, paddingVertical: 8, paddingHorizontal: 11, borderRadius: 10, backgroundColor: '#F0F2EE' },
  reminderButtonOn: { backgroundColor: '#DDEEE3' },
  reminderText: { color: '#526059', fontSize: 10, fontWeight: '800' },
  reminderTextOn: { color: '#237150' },
  noteBox: { marginTop: 6, padding: 16, borderRadius: 16, backgroundColor: '#F5EEDC', borderWidth: 1, borderColor: '#EBDDAD' },
  noteTitle: { color: '#795612', fontSize: 12, fontWeight: '800' },
  noteText: { marginTop: 6, color: '#876F38', fontSize: 11, lineHeight: 17 },
  pressed: { opacity: 0.72, transform: [{ scale: 0.985 }] },
});
