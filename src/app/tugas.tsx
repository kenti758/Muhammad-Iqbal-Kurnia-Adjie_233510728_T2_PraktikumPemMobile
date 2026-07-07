import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { initialTasks, StudyTask } from '../data/plannerData';

type Filter = 'Semua' | 'Aktif' | 'Selesai';

const filters: Filter[] = ['Semua', 'Aktif', 'Selesai'];

export default function TasksScreen() {
  const [tasks, setTasks] = useState<StudyTask[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>('Semua');

  const visibleTasks = useMemo(() => {
    if (filter === 'Aktif') return tasks.filter((task) => !task.completed);
    if (filter === 'Selesai') return tasks.filter((task) => task.completed);
    return tasks;
  }, [filter, tasks]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>PENGELOLAAN TARGET BELAJAR</Text>
        <Text style={styles.title}>Target Akademik</Text>
        <Text style={styles.subtitle}>
          Tandai pekerjaan yang selesai agar prioritas kuliah tetap terkendali.
        </Text>

        <View style={styles.progressCard}>
          <View style={styles.progressHeading}>
            <View>
              <Text style={styles.progressLabel}>KEMAJUAN MINGGU INI</Text>
              <Text style={styles.progressValue}>{completedCount} dari {tasks.length} target selesai</Text>
            </View>
            <Text style={styles.progressPercent}>{Math.round((completedCount / tasks.length) * 100)}%</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${(completedCount / tasks.length) * 100}%` }]} />
          </View>
          <Text style={styles.progressNote}>{activeCount} target masih memerlukan perhatian.</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {filters.map((item) => (
            <Pressable
              key={item}
              onPress={() => setFilter(item)}
              style={({ pressed }) => [styles.filterChip, filter === item && styles.filterChipActive, pressed && styles.pressed]}>
              <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Text style={styles.listTitle}>{filter === 'Semua' ? 'Semua target' : `Target ${filter.toLowerCase()}`}</Text>

        {visibleTasks.map((task) => (
          <Pressable
            key={task.id}
            onPress={() => toggleTask(task.id)}
            style={({ pressed }) => [styles.taskCard, task.completed && styles.taskCardDone, pressed && styles.pressed]}>
            <View style={[styles.checkbox, task.completed && styles.checkboxDone]}>
              <Text style={styles.checkmark}>{task.completed ? '✓' : ''}</Text>
            </View>
            <View style={styles.taskMain}>
              <View style={styles.taskHeader}>
                <Text style={[styles.taskCourse, task.completed && styles.mutedText]}>{task.course}</Text>
                <View style={[styles.priorityChip, task.priority === 'Tinggi' && styles.priorityHigh, task.priority === 'Sedang' && styles.priorityMedium]}>
                  <Text style={[styles.priorityText, task.priority === 'Tinggi' && styles.priorityHighText, task.priority === 'Sedang' && styles.priorityMediumText]}>{task.priority}</Text>
                </View>
              </View>
              <Text style={[styles.taskTitle, task.completed && styles.taskTitleDone]}>{task.title}</Text>
              <Text style={[styles.dueText, task.completed && styles.mutedText]}>Batas: {task.due}</Text>
            </View>
          </Pressable>
        ))}

        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>✦</Text>
          <View style={styles.tipMain}>
            <Text style={styles.tipTitle}>Fitur yang dapat didemokan</Text>
            <Text style={styles.tipText}>Tekan kartu tugas untuk mengubah status selesai. Daftar dan persentase akan diperbarui otomatis.</Text>
          </View>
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
  progressCard: { marginTop: 22, padding: 18, borderRadius: 20, backgroundColor: '#1F5A44' },
  progressHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  progressLabel: { color: '#CBE8D8', fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  progressValue: { marginTop: 7, color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  progressPercent: { color: '#F4C76F', fontSize: 25, fontWeight: '900' },
  track: { height: 8, overflow: 'hidden', marginTop: 18, borderRadius: 5, backgroundColor: '#4A806B' },
  fill: { height: '100%', borderRadius: 5, backgroundColor: '#F4C76F' },
  progressNote: { marginTop: 9, color: '#D2E9DC', fontSize: 11 },
  filterRow: { gap: 9, paddingTop: 20, paddingBottom: 3 },
  filterChip: { paddingVertical: 9, paddingHorizontal: 14, borderRadius: 21, backgroundColor: '#E8ECE7' },
  filterChipActive: { backgroundColor: '#2A7B65' },
  filterText: { color: '#63716A', fontSize: 11, fontWeight: '800' },
  filterTextActive: { color: '#FFFFFF' },
  listTitle: { marginTop: 20, color: '#1C2D28', fontSize: 17, fontWeight: '800' },
  taskCard: { flexDirection: 'row', marginTop: 12, padding: 15, borderRadius: 18, borderWidth: 1, borderColor: '#E5EAE5', backgroundColor: '#FFFFFF' },
  taskCardDone: { backgroundColor: '#F1F5F1' },
  checkbox: { width: 23, height: 23, marginTop: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 8, borderWidth: 1.5, borderColor: '#A5B3AA' },
  checkboxDone: { borderColor: '#2A7B65', backgroundColor: '#2A7B65' },
  checkmark: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
  taskMain: { flex: 1, marginLeft: 12 },
  taskHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  taskCourse: { flex: 1, color: '#2A7B65', fontSize: 10, fontWeight: '900' },
  priorityChip: { paddingVertical: 4, paddingHorizontal: 7, borderRadius: 7, backgroundColor: '#E8F1EB' },
  priorityHigh: { backgroundColor: '#FBE7E4' },
  priorityMedium: { backgroundColor: '#FBF1DD' },
  priorityText: { color: '#2A7B65', fontSize: 9, fontWeight: '800' },
  priorityHighText: { color: '#B94D43' },
  priorityMediumText: { color: '#A86B18' },
  taskTitle: { marginTop: 8, color: '#1C2D28', fontSize: 14, fontWeight: '800', lineHeight: 20 },
  taskTitleDone: { color: '#839087', textDecorationLine: 'line-through' },
  dueText: { marginTop: 7, color: '#7A867F', fontSize: 10 },
  mutedText: { color: '#89938D' },
  tipCard: { flexDirection: 'row', marginTop: 21, padding: 15, borderRadius: 17, backgroundColor: '#F7EEDA', borderWidth: 1, borderColor: '#EADBB4' },
  tipIcon: { color: '#A4701A', fontSize: 19 },
  tipMain: { flex: 1, marginLeft: 10 },
  tipTitle: { color: '#795612', fontSize: 12, fontWeight: '800' },
  tipText: { marginTop: 5, color: '#866F3B', fontSize: 10, lineHeight: 16 },
  pressed: { opacity: 0.72, transform: [{ scale: 0.985 }] },
});
