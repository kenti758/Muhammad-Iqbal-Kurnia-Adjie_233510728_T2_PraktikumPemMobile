import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { initialTasks, weeklySchedule } from '../data/plannerData';

const todaySchedule = weeklySchedule.filter((item) => item.day === 'Selasa');
const nextClass = todaySchedule[0];
const unfinishedTasks = initialTasks.filter((item) => !item.completed);

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.brand}>CLASSMATE</Text>
            <Text style={styles.greeting}>Halo, Mahasiswa</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>CM</Text>
          </View>
        </View>

        <View style={styles.dateCard}>
          <View>
            <Text style={styles.dateEyebrow}>AGENDA HARI INI</Text>
            <Text style={styles.dateTitle}>Selasa, 07 Juli</Text>
            <Text style={styles.dateDescription}>
              Ada {todaySchedule.length} kelas dan {unfinishedTasks.length} target yang perlu diperhatikan.
            </Text>
          </View>
          <View style={styles.dateBadge}>
            <Text style={styles.dateNumber}>07</Text>
            <Text style={styles.dateMonth}>JUL</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Kelas berikutnya</Text>
        <View style={styles.nextCard}>
          <View style={styles.nextTop}>
            <View style={styles.liveChip}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>SEGERA DIMULAI</Text>
            </View>
            <Text style={styles.timeText}>{nextClass.start}–{nextClass.end}</Text>
          </View>

          <Text style={styles.nextCourse}>{nextClass.course}</Text>
          <Text style={styles.nextCode}>{nextClass.code} · {nextClass.lecturer}</Text>

          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>⌖</Text>
            <Text style={styles.locationText}>{nextClass.room}</Text>
            <View style={styles.modeChip}>
              <Text style={styles.modeText}>{nextClass.mode}</Text>
            </View>
          </View>
        </View>

        <View style={styles.metricRow}>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{todaySchedule.length}</Text>
            <Text style={styles.metricLabel}>KELAS HARI INI</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>18</Text>
            <Text style={styles.metricLabel}>SKS BERJALAN</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{unfinishedTasks.length}</Text>
            <Text style={styles.metricLabel}>TARGET AKTIF</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Susunan hari ini</Text>
          <Link href="/jadwal" style={styles.linkText}>Lihat semua</Link>
        </View>

        {todaySchedule.map((item, index) => (
          <View key={item.id} style={styles.agendaRow}>
            <View style={styles.agendaTime}>
              <Text style={styles.agendaTimeText}>{item.start}</Text>
              {index < todaySchedule.length - 1 && <View style={styles.line} />}
            </View>
            <View style={styles.agendaCard}>
              <View style={styles.agendaTitleRow}>
                <Text style={styles.agendaCourse}>{item.course}</Text>
                <Text style={styles.agendaMode}>{item.mode}</Text>
              </View>
              <Text style={styles.agendaDetail}>{item.room} · {item.end}</Text>
            </View>
          </View>
        ))}

        <Text style={[styles.sectionTitle, styles.spacedTitle]}>Akses cepat</Text>
        <View style={styles.quickGrid}>
          <Link href="/jadwal" asChild>
            <Pressable style={({ pressed }) => [styles.quickCard, pressed && styles.pressed]}>
              <Text style={styles.quickIcon}>▤</Text>
              <Text style={styles.quickTitle}>Agenda Mingguan</Text>
              <Text style={styles.quickDesc}>Atur kelas per hari</Text>
            </Pressable>
          </Link>
          <Link href="/tugas" asChild>
            <Pressable style={({ pressed }) => [styles.quickCard, pressed && styles.pressed]}>
              <Text style={styles.quickIcon}>✓</Text>
              <Text style={styles.quickTitle}>Target Akademik</Text>
              <Text style={styles.quickDesc}>Pantau tugas kuliah</Text>
            </Pressable>
          </Link>
          <Link href="/kelas" asChild>
            <Pressable style={({ pressed }) => [styles.quickCard, pressed && styles.pressed]}>
              <Text style={styles.quickIcon}>◌</Text>
              <Text style={styles.quickTitle}>Kelas Saya</Text>
              <Text style={styles.quickDesc}>Lihat progres materi</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F7F2' },
  content: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 34 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: '#2A7B65', fontSize: 11, fontWeight: '900', letterSpacing: 1.7 },
  greeting: { marginTop: 5, color: '#1C2D28', fontSize: 25, fontWeight: '800' },
  avatar: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: '#DDEDE5' },
  avatarText: { color: '#2A7B65', fontSize: 12, fontWeight: '900' },
  dateCard: { marginTop: 24, flexDirection: 'row', justifyContent: 'space-between', padding: 20, borderRadius: 24, backgroundColor: '#1F5A44' },
  dateEyebrow: { color: '#CBE8D8', fontSize: 10, fontWeight: '800', letterSpacing: 1.05 },
  dateTitle: { marginTop: 8, color: '#FFFFFF', fontSize: 23, fontWeight: '800' },
  dateDescription: { width: '80%', marginTop: 9, color: '#D8F0E3', fontSize: 13, lineHeight: 19 },
  dateBadge: { width: 54, height: 63, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: '#F2B963' },
  dateNumber: { color: '#1C2D28', fontSize: 21, fontWeight: '900' },
  dateMonth: { marginTop: 1, color: '#1C2D28', fontSize: 9, fontWeight: '900', letterSpacing: 0.7 },
  sectionTitle: { marginTop: 25, color: '#1C2D28', fontSize: 17, fontWeight: '800' },
  nextCard: { marginTop: 12, padding: 18, borderRadius: 22, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9ECE5', shadowColor: '#18322A', shadowOpacity: 0.07, shadowRadius: 11, elevation: 2 },
  nextTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  liveChip: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, paddingHorizontal: 9, borderRadius: 20, backgroundColor: '#E8F5EE' },
  liveDot: { width: 6, height: 6, marginRight: 6, borderRadius: 3, backgroundColor: '#2A7B65' },
  liveText: { color: '#2A7B65', fontSize: 9, fontWeight: '900', letterSpacing: 0.65 },
  timeText: { color: '#61706A', fontSize: 11, fontWeight: '800' },
  nextCourse: { marginTop: 19, color: '#1C2D28', fontSize: 20, fontWeight: '800' },
  nextCode: { marginTop: 6, color: '#77827C', fontSize: 12 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16, paddingTop: 13, borderTopWidth: 1, borderTopColor: '#EFF1ED' },
  locationIcon: { color: '#E08E32', fontSize: 16 },
  locationText: { flex: 1, marginLeft: 6, color: '#4D5E57', fontSize: 12, fontWeight: '700' },
  modeChip: { paddingVertical: 5, paddingHorizontal: 8, borderRadius: 8, backgroundColor: '#F7F1E6' },
  modeText: { color: '#A96617', fontSize: 10, fontWeight: '800' },
  metricRow: { flexDirection: 'row', gap: 10, marginTop: 13 },
  metricCard: { flex: 1, paddingVertical: 15, paddingHorizontal: 8, borderRadius: 16, backgroundColor: '#EDEFEA' },
  metricValue: { color: '#1C2D28', fontSize: 20, fontWeight: '900', textAlign: 'center' },
  metricLabel: { marginTop: 5, color: '#6D7972', fontSize: 8, fontWeight: '800', letterSpacing: 0.5, textAlign: 'center' },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  linkText: { marginTop: 26, color: '#2A7B65', fontSize: 12, fontWeight: '800' },
  agendaRow: { flexDirection: 'row', minHeight: 80, marginTop: 13 },
  agendaTime: { width: 50, alignItems: 'center' },
  agendaTimeText: { color: '#61706A', fontSize: 11, fontWeight: '800' },
  line: { flex: 1, width: 1, marginTop: 8, backgroundColor: '#CDD6D0' },
  agendaCard: { flex: 1, alignSelf: 'flex-start', marginLeft: 9, padding: 14, borderLeftWidth: 4, borderLeftColor: '#2A7B65', borderRadius: 14, backgroundColor: '#FFFFFF' },
  agendaTitleRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 9 },
  agendaCourse: { flex: 1, color: '#1C2D28', fontSize: 14, fontWeight: '800' },
  agendaMode: { color: '#2A7B65', fontSize: 10, fontWeight: '800' },
  agendaDetail: { marginTop: 7, color: '#75817A', fontSize: 11 },
  spacedTitle: { marginTop: 12 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
  quickCard: { width: '48%', minHeight: 122, justifyContent: 'space-between', padding: 15, borderRadius: 18, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E9ECE5' },
  quickIcon: { color: '#2A7B65', fontSize: 22, fontWeight: '800' },
  quickTitle: { marginTop: 11, color: '#1C2D28', fontSize: 13, fontWeight: '800' },
  quickDesc: { marginTop: 4, color: '#7B867F', fontSize: 10, lineHeight: 14 },
  pressed: { opacity: 0.68, transform: [{ scale: 0.985 }] },
});
