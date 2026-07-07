import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#F7F7F2' },
          headerTintColor: '#1C2D28',
          headerTitleStyle: { fontWeight: '800' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: '#F7F7F2' },
        }}>
        <Stack.Screen name="index" options={{ title: 'ClassMate Planner', headerShown: false }} />
        <Stack.Screen name="jadwal" options={{ title: 'Agenda Mingguan' }} />
        <Stack.Screen name="tugas" options={{ title: 'Target Akademik' }} />
        <Stack.Screen name="kelas" options={{ title: 'Kelas Saya' }} />
      </Stack>
    </>
  );
}
