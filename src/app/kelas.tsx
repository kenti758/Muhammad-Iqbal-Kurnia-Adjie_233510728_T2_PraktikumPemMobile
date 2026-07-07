import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { courseProgress, weeklySchedule } from '../data/plannerData';

export default function CoursesScreen() {
  const totalSessions = weeklySchedule.length;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>RINGKASAN SEMESTER</Text>
        <Text style={styles.title}>Kelas Saya</Text>
        <Text style={styles.subtitle}>
          Pantau mata kuliah yang berjalan dan kemajuan materi yang telah dipelajari.
        </Text>

        <View style={styles.overviewRow}>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>{courseProgress.length}</Text>
            <Text style={styles.overviewLabel}>MATA KULIAH</Text>
          </View>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>{totalSessions}</Text>
            <Text style={styles.overviewLabel}>SESI / MINGGU</Text>
          </View>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>18</Text>
            <Text style={styles.overviewLabel}>TOTAL SKS</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Progres pembelajaran</Text>
        {courseProgress.map((course) => (
          <View key={course.id} style={styles.courseCard}>
            <View style={styles.courseTop}>
              <View style={[styles.courseIcon, { backgroundColor: `${course.color}1A` }]}>
                <Text style={[styles.courseIconText, { color: course.color }]}>{course.name.charAt(0)}</Text>
              </View>
              <View style={styles.courseInfo}>
                <Text style={styles.courseName}>{course.name}</Text>
                <Text style={styles.courseCode}>{course.code}</Text>
              </View>
              <Text style={[styles.coursePercent, { color: course.color }]}>{course.progress}%</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${course.progress}%`, backgroundColor: course.color }]} />
            </View>
            <Text style={styles.courseDetail}>Materi semester telah dipelajari</Text>
          </View>
        ))}

        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>Butuh melihat detail waktu kelas?</Text>
          <Text style={styles.footerText}>Buka agenda mingguan untuk memeriksa jadwal dan mengaktifkan pengingat per sesi.</Text>
          <Link href="/jadwal" asChild>
            <Pressable style={({ pressed }) => [styles.footerButton, pressed && styles.pressed]}>
              <Text style={styles.footerButtonText}>Buka Agenda Mingguan</Text>
              <Text style={styles.arrow}>→</Text>
            </Pressable>
          </Link>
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
  overviewRow: { flexDirection: 'row', gap: 9, marginTop: 22 },
  overviewCard: { flex: 1, paddingVertical: 15, paddingHorizontal: 6, borderRadius: 16, backgroundColor: '#E9EEE9' },
  overviewValue: { color: '#1C2D28', fontSize: 21, fontWeight: '900', textAlign: 'center' },
  overviewLabel: { marginTop: 5, color: '#6C7971', fontSize: 8, fontWeight: '800', letterSpacing: 0.48, textAlign: 'center' },
  sectionTitle: { marginTop: 26, color: '#1C2D28', fontSize: 17, fontWeight: '800' },
  courseCard: { marginTop: 12, padding: 16, borderRadius: 18, borderWidth: 1, borderColor: '#E5EAE5', backgroundColor: '#FFFFFF' },
  courseTop: { flexDirection: 'row', alignItems: 'center' },
  courseIcon: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14 },
  courseIconText: { fontSize: 18, fontWeight: '900' },
  courseInfo: { flex: 1, marginLeft: 11 },
  courseName: { color: '#1C2D28', fontSize: 14, fontWeight: '800' },
  courseCode: { marginTop: 4, color: '#7C8780', fontSize: 10, fontWeight: '700' },
  coursePercent: { fontSize: 15, fontWeight: '900' },
  track: { height: 7, overflow: 'hidden', marginTop: 16, borderRadius: 5, backgroundColor: '#E9EDEA' },
  fill: { height: '100%', borderRadius: 5 },
  courseDetail: { marginTop: 7, color: '#849087', fontSize: 10 },
  footerCard: { marginTop: 22, padding: 18, borderRadius: 20, backgroundColor: '#1F5A44' },
  footerTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  footerText: { marginTop: 7, color: '#D3E9DC', fontSize: 11, lineHeight: 17 },
  footerButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, paddingVertical: 12, paddingHorizontal: 13, borderRadius: 12, backgroundColor: '#F3BD68' },
  footerButtonText: { color: '#1C2D28', fontSize: 11, fontWeight: '900' },
  arrow: { color: '#1C2D28', fontSize: 17, fontWeight: '800' },
  pressed: { opacity: 0.72, transform: [{ scale: 0.985 }] },
});
