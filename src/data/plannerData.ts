export type DayName = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat';

export type ClassSession = {
  id: string;
  day: DayName;
  course: string;
  code: string;
  lecturer: string;
  start: string;
  end: string;
  room: string;
  mode: 'Luring' | 'Daring';
  category: 'teori' | 'praktikum' | 'diskusi';
};

export type StudyTask = {
  id: string;
  course: string;
  title: string;
  due: string;
  dueDay: string;
  priority: 'Tinggi' | 'Sedang' | 'Rendah';
  completed: boolean;
};

export const DAYS: DayName[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

export const weeklySchedule: ClassSession[] = [
  {
    id: 'sen-1',
    day: 'Senin',
    course: 'Pemrograman Mobile',
    code: 'IF-421',
    lecturer: 'R. Putra, M.Kom.',
    start: '08.00',
    end: '10.30',
    room: 'Lab Mobile 2',
    mode: 'Luring',
    category: 'praktikum',
  },
  {
    id: 'sen-2',
    day: 'Senin',
    course: 'Analisis dan Desain Sistem',
    code: 'IF-414',
    lecturer: 'D. Wahyuni, M.T.',
    start: '13.00',
    end: '15.30',
    room: 'Ruang C-204',
    mode: 'Luring',
    category: 'teori',
  },
  {
    id: 'sel-1',
    day: 'Selasa',
    course: 'Basis Data Lanjut',
    code: 'IF-410',
    lecturer: 'S. Anindita, M.Kom.',
    start: '08.00',
    end: '10.30',
    room: 'Ruang B-303',
    mode: 'Luring',
    category: 'teori',
  },
  {
    id: 'sel-2',
    day: 'Selasa',
    course: 'Rekayasa Perangkat Lunak',
    code: 'IF-402',
    lecturer: 'H. Kusuma, M.T.',
    start: '11.00',
    end: '12.40',
    room: 'Ruang B-305',
    mode: 'Luring',
    category: 'diskusi',
  },
  {
    id: 'sel-3',
    day: 'Selasa',
    course: 'Kecerdasan Buatan',
    code: 'IF-405',
    lecturer: 'A. Rizky, M.Kom.',
    start: '14.00',
    end: '16.30',
    room: 'Kelas Virtual 4',
    mode: 'Daring',
    category: 'praktikum',
  },
  {
    id: 'rab-1',
    day: 'Rabu',
    course: 'Jaringan Komputer',
    code: 'IF-308',
    lecturer: 'M. Ardiansyah, M.T.',
    start: '09.00',
    end: '11.30',
    room: 'Lab Jaringan',
    mode: 'Luring',
    category: 'praktikum',
  },
  {
    id: 'rab-2',
    day: 'Rabu',
    course: 'Statistika Informatika',
    code: 'IF-306',
    lecturer: 'N. Safitri, M.Stat.',
    start: '13.00',
    end: '14.40',
    room: 'Ruang A-102',
    mode: 'Luring',
    category: 'teori',
  },
  {
    id: 'kam-1',
    day: 'Kamis',
    course: 'Keamanan Informasi',
    code: 'IF-416',
    lecturer: 'E. Setiawan, M.Kom.',
    start: '08.00',
    end: '10.30',
    room: 'Ruang C-201',
    mode: 'Luring',
    category: 'teori',
  },
  {
    id: 'kam-2',
    day: 'Kamis',
    course: 'Interaksi Manusia dan Komputer',
    code: 'IF-320',
    lecturer: 'P. Lestari, M.Ds.',
    start: '13.00',
    end: '15.30',
    room: 'Studio UI/UX',
    mode: 'Luring',
    category: 'diskusi',
  },
  {
    id: 'jum-1',
    day: 'Jumat',
    course: 'Manajemen Proyek TI',
    code: 'IF-418',
    lecturer: 'F. Nugroho, M.M.',
    start: '08.30',
    end: '11.00',
    room: 'Ruang A-301',
    mode: 'Luring',
    category: 'diskusi',
  },
];

export const initialTasks: StudyTask[] = [
  {
    id: 'task-1',
    course: 'Pemrograman Mobile',
    title: 'Selesaikan halaman Agenda Mingguan',
    due: 'Hari ini, 21.00',
    dueDay: 'Selasa',
    priority: 'Tinggi',
    completed: false,
  },
  {
    id: 'task-2',
    course: 'Basis Data Lanjut',
    title: 'Kumpulkan rancangan ERD sistem perpustakaan',
    due: 'Besok, 23.59',
    dueDay: 'Rabu',
    priority: 'Tinggi',
    completed: false,
  },
  {
    id: 'task-3',
    course: 'Kecerdasan Buatan',
    title: 'Baca materi algoritma pencarian heuristik',
    due: 'Kamis, 18.00',
    dueDay: 'Kamis',
    priority: 'Sedang',
    completed: false,
  },
  {
    id: 'task-4',
    course: 'Jaringan Komputer',
    title: 'Unggah laporan konfigurasi subnetting',
    due: 'Jumat, 20.00',
    dueDay: 'Jumat',
    priority: 'Sedang',
    completed: false,
  },
  {
    id: 'task-5',
    course: 'Statistika Informatika',
    title: 'Kerjakan latihan distribusi probabilitas',
    due: 'Senin depan, 08.00',
    dueDay: 'Senin',
    priority: 'Rendah',
    completed: true,
  },
];

export const courseProgress = [
  { id: 'course-1', name: 'Pemrograman Mobile', code: 'IF-421', progress: 68, color: '#2A7B65' },
  { id: 'course-2', name: 'Basis Data Lanjut', code: 'IF-410', progress: 54, color: '#E08E32' },
  { id: 'course-3', name: 'Kecerdasan Buatan', code: 'IF-405', progress: 41, color: '#5768B1' },
  { id: 'course-4', name: 'Rekayasa Perangkat Lunak', code: 'IF-402', progress: 72, color: '#B65B6B' },
];

export const categoryLabel: Record<ClassSession['category'], string> = {
  teori: 'Teori',
  praktikum: 'Praktikum',
  diskusi: 'Diskusi',
};
