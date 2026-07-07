# ClassMate Planner — Aplikasi Jadwal Kuliah

ClassMate Planner adalah proyek praktikum pemrograman mobile menggunakan **Expo, React Native, dan TypeScript**. Aplikasi ini mengusung konsep asisten akademik personal: pengguna dapat melihat agenda kuliah mingguan, mengaktifkan pengingat tiap sesi, memantau progres mata kuliah, serta menandai target akademik yang telah selesai.

## Perbedaan dengan proyek sumber

Proyek ini dibuat ulang dengan konsep dan struktur antarmuka yang berbeda.

- Konsep lama: daftar mata kuliah, jadwal mingguan statis, dan daftar pertemuan bertema antariksa.
- Konsep baru: dashboard produktivitas akademik dengan agenda harian, jadwal interaktif per hari, pengingat sesi, daftar tugas yang dapat ditandai selesai, serta progres mata kuliah.
- Tema visual berubah menjadi productivity planner dengan palet terang hijau-krem; tidak menggunakan konsep Galaxy Campus.
- Navigasi bertambah menjadi empat halaman: Beranda, Agenda Mingguan, Target Akademik, dan Kelas Saya.

## Fitur utama

1. **Beranda agenda harian**: menampilkan jadwal terdekat, ringkasan kelas, SKS, dan target aktif.
2. **Agenda mingguan interaktif**: pilihan hari kuliah, timeline sesi, informasi dosen/ruang/moda, dan tombol pengingat.
3. **Target akademik**: filter Semua/Aktif/Selesai serta checkbox untuk memperbarui status dan progres secara langsung.
4. **Kelas saya**: ringkasan semester dan progress bar pembelajaran per mata kuliah.
5. **Routing antarlayar** menggunakan Expo Router.

## Prasyarat yang harus diinstal

- Node.js versi LTS (sudah termasuk `npm`).
- Aplikasi **Expo Go** pada perangkat Android, bila ingin menjalankan aplikasi dari ponsel.
- Android Studio hanya diperlukan bila ingin menggunakan Android Emulator.

## Cara menjalankan proyek

Buka terminal pada folder proyek, lalu jalankan:

```bash
npm install
npx expo start
```

Setelah Expo berjalan:

- Tekan `a` untuk membuka Android Emulator.
- Pindai QR code melalui aplikasi Expo Go bila ponsel dan laptop berada pada jaringan Wi-Fi yang sama.
- Tekan `w` untuk membuka versi web di browser.

## Perintah tambahan

```bash
npx expo start --clear
```

Gunakan perintah tersebut jika cache Expo menyebabkan tampilan kode lama masih muncul.

```bash
npm run web
```

Menjalankan proyek langsung dalam mode web.

## Struktur utama proyek

```text
src/
├── app/
│   ├── _layout.tsx      # Konfigurasi navigasi
│   ├── index.tsx        # Beranda / agenda hari ini
│   ├── jadwal.tsx       # Jadwal mingguan interaktif
│   ├── tugas.tsx        # Target akademik
│   └── kelas.tsx        # Progress mata kuliah
└── data/
    └── plannerData.ts   # Data jadwal, tugas, dan progres
```

## Catatan praktikum

Data aplikasi masih menggunakan data lokal pada `src/data/plannerData.ts`. Status pengingat dan status tugas menggunakan React state, sehingga berubah selama aplikasi berjalan dan akan kembali ke data awal ketika aplikasi di-reload.
