# PeriLearn  (Platform Pembelajaran Interaktif Keliling Bangun Datar)

> Platform web edukasi interaktif berbasis Single Page Application (SPA) React yang dirancang khusus untuk membantu siswa SD/SMP memahami konsep keliling bangun datar dengan gaya visual, animasi, dan warna ceria .

---

## 🌟 Fitur Utama 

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


