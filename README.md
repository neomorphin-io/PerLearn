# PeriLearn ✨ (Platform Pembelajaran Interaktif Keliling Bangun Datar)

> Platform web edukasi interaktif berbasis Single Page Application (SPA) React yang dirancang khusus untuk membantu siswa SD/SMP memahami konsep keliling bangun datar dengan gaya visual, animasi, dan warna ceria ala **Blooket**.

---

## 🌟 Fitur Utama & Kepatuhan SRS (Software Requirements Specification)

### 1. FR-01: Modul Kalkulator & Kanvas Interaktif (`<ShapeCanvas/>`)
- **7 Bangun Datar Lengkap**: Persegi, Persegi Panjang, Segitiga (Sama Sisi, Siku-siku, Sama Kaki), Lingkaran, Trapesium, Belah Ketupat, dan Layang-layang.
- **Interactive Dimension Control (`<ControlPanel/>`)**: Slider dinamis dan input angka real-time dengan batas minimal/maksimal dan preset kontekstual (misal: Ubin Lantai, Meja Belajar, Layar HP, Jam Dinding).
- **Color-Coded Segments**: Setiap segmen sisi diberi kode warna kontras tinggi yang konsisten (Sisi A = Biru Langit, Sisi B = Hijau Zamrud, Sisi C = Kuning Kunyit, Sisi D = Merah Mawar), tersinkronisasi penuh dengan komponen penjabaran rumus (`<FormulaBreakdown/>`).

### 2. FR-02: Fitur Unggulan "Bedah & Bentangkan" (Unfold to Straight Line)
- **Tombol Aksi Interaktif**: Tombol *"Bedah & Bentangkan!"* dengan efek 3D ala Blooket yang memotong sudut bangun datar dan memutar/menggeser setiap segmen menjadi 1 garis lurus di atas penggaris digital.
- **SVG Path & Coordinate Interpolation**: Animasi 60 FPS halus dengan busur trajectory pembentangan dan pemudaran isi interior bangun (menegaskan konsep edukatif: *Keliling adalah garis batas tepi, BUKAN luas area*).
- **Unwinding Ribbon Lingkaran**: Busur keliling lingkaran dibelah di puncak dan digulirkan menjadi garis lurus sepanjang $\approx 3.14 \times d$ cm di atas penggaris digital.
- **Proyeksi Penggaris Digital (`<DigitalRuler/>`)**: Skala centimeter dan milimeter presisi dengan penanda warna per segmen dan bendera total keliling di ujung garis.
- **Live Color-Coded Formula**: Penjabaran dinamis $K = \text{Sisi A (Biru)} + \text{Sisi B (Hijau)} + \dots$ dengan hover highlight interaktif.

### 3. FR-03: Modul Evaluasi & Kuis Berlevel (`<QuizModule/>`)
- **3 Tingkat Kesulitan Berjenjang**:
  - **Level 1**: Menghitung Keliling Dasar dari gambar bangun datar.
  - **Level 2**: Soal Cerita Kontekstual kehidupan nyata (pagar kebun sayur, renda taplak meja, lintasan lari lapangan).
  - **Level 3**: Reverse Solver / Sisi Misterius (Keliling sudah diketahui, cari panjang sisi yang hilang).
- **Blooket-Style 4-Colored Answer Buttons**: 4 tombol pilihan ganda warna-warni (Merah, Biru, Hijau, Kuning) dengan simbol ikon unik (▲, ◆, ●, ■).
- **Instant Step-by-Step Breakdown**: Setiap jawaban langsung menyajikan visual feedback instan beserta langkah-langkah penyelesaian rinci.
- **Streak Tracker & Peti Hadiah Blooket (`<MysteryChestModal/>`)**: Animasi peti misteri yang bergetar dan meledak dengan hujan konfeti (*canvas-confetti*), memberikan PeriCoins dan EXP.

### 4. Tambahan Fitur Spesial
- **Maskot Companion Blook (`<BlookCompanion/>`)**: PeriBot 3000, Froggie Peri, Foxy Pintar, Kitty Cube, dan Prof. Owl dengan balon ucapan reaktif dan pemilih avatar.
- **Audio Synthesizer (Web Audio API)**: Efek suara pop, swoosh, koin chimes, jawaban benar/salah, dan fanfare kemenangan tanpa ketergantungan file eksternal. Tombol Mute/Unmute tersedia di Navbar.
- **Ensiklopedia Rumus (`<EncyclopediaModule/>`)**: Kartu referensi cepat 7 bangun datar dengan tombol langsung lompat ke kanvas.
- **Mode Pendidik / Demonstrasi Kelas (`<TeacherModule/>`)**: Panduan langkah demi langkah untuk guru dengan analogi konsep, miskonsepsi umum, dan pertanyaan pemantik diskusi siswa.

---

## 🚀 Panduan Menjalankan Proyek

### Prasyarat
- Node.js (v18+)
- npm (v9+)

### Langkah Instalasi & Menjalankan
```bash
# 1. Masuk ke direktori proyek
cd "d:/ANTIGRAVITY/PROJECT TES/PerLearn"

# 2. Instal dependensi (jika belum)
npm install

# 3. Jalankan server pengembangan lokal (Vite)
npm run dev

# 4. Buka di browser
# http://localhost:5173
```

### Build Produksi
```bash
npm run build
```
Hasil build produksi yang optimal akan berada di direktori `dist/`.

---

## 📂 Struktur Arsitektur Komponen

```
src/
├── audio/
│   └── soundEffects.js         # Web Audio API Synthesizer (Pops, Chimes, Fanfare)
├── components/
│   ├── canvas/
│   │   ├── BlookCompanion.jsx  # Maskot interaktif & balon dialog
│   │   ├── DigitalRuler.jsx    # SVG Penggaris presisi skala cm/mm
│   │   └── ShapeCanvas.jsx     # Inline SVG Engine 2D & Unfolding ke 1D
│   ├── controls/
│   │   ├── ControlPanel.jsx    # Slider dimensi, preset & tombol Bedah
│   │   └── FormulaBreakdown.jsx# Rumus matematika dengan warna segmen
│   ├── encyclopedia/
│   │   └── EncyclopediaModule.jsx # Katalog 7 bangun datar & rumus
│   ├── explorer/
│   │   └── InteractiveModule.jsx  # Wadah utama kanvas & kontrol
│   ├── layout/
│   │   ├── AppLayout.jsx       # Layout utama & state navigasi tab
│   │   └── Navbar.jsx          # Header gaya Blooket, koin, level & suara
│   ├── quiz/
│   │   ├── MysteryChestModal.jsx # Peti hadiah dengan konfeti & koin
│   │   └── QuizModule.jsx      # Engine kuis 3 level & tombol 4 warna
│   └── teacher/
│       └── TeacherModule.jsx   # Mode demonstrasi & panduan pendidik
├── data/
│   ├── blooksData.jsx          # Data maskot Blooket & SVG muka
│   ├── quizQuestions.js        # Bank soal Level 1, 2, dan 3
│   └── shapesData.js           # Konfigurasi geometri 7 bangun datar
├── App.jsx
├── index.css                   # Custom 3D button utility & dot grid Blooket
└── main.jsx
```
