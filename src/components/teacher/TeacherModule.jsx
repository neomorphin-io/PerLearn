import React, { useState } from 'react';
import { sounds } from '../../audio/soundEffects';
import {
  GraduationCap,
  Presentation,
  AlertTriangle,
  Lightbulb,
  CheckCircle,
} from 'lucide-react';

/**
 * TeacherModule - Mathigon Polypad clean classroom presentation mode & teacher guide
 */
export default function TeacherModule({ onSwitchToExplorer }) {
  const [activeStep, setActiveStep] = useState(0);

  const teachingSteps = [
    {
      title: '1. Pengenalan Konsep Dasar: Apa itu Keliling?',
      goal: 'Menanamkan pemahaman intuitif bahwa keliling adalah jarak total mengitari batas tepi suatu bidang datar.',
      analogy: 'Bayangkan seekor semut berjalan menyusuri pagar dari titik awal sampai kembali lagi ke titik awal. Total langkah semut tersebut adalah kelilingnya.',
      misconception: 'Siswa sering tertukar antara Keliling (panjang garis tepi) dengan Luas (besaran daerah di dalam bidang).',
      tip: 'Gunakan fitur "Bedah & Bentangkan" untuk menunjukkan bahwa saat bangun dibuka, isi bagian dalamnya hilang dan hanya tersisa garis tepi.',
    },
    {
      title: '2. Mengapa Kode Warna Segmen Membantu Siswa?',
      goal: 'Menghubungkan representasi visual dengan rumus matematika abstrak.',
      analogy: 'Setiap sisi memiliki warna berbeda (Biru, Hijau, Kuning, Merah). Siswa tidak lagi menghafal huruf p atau l secara buta, melainkan melihat segmen fisiknya.',
      misconception: 'Siswa sering lupa menjumlahkan 2 sisi lainnya pada persegi panjang (hanya menghitung p + l).',
      tip: 'Sorot warna segmen di rumus untuk memperlihatkan bahwa ada 2 pasang sisi yang sama panjang.',
    },
    {
      title: '3. Inovasi "Bedah & Bentangkan" di Atas Penggaris',
      goal: 'Membuktikan secara empiris bahwa Keliling 2D dapat diubah menjadi 1D di atas penggaris digital.',
      analogy: 'Seperti membuka kotak kardus atau membentangkan kawat yang semula ditekuk menjadi lurus.',
      misconception: 'Siswa mengira bangun yang bentuknya berbeda tidak bisa dibandingkan kelilingnya.',
      tip: 'Bandingkan persegi 6x6 (K=24) dengan persegi panjang 8x4 (K=24). Keduanya menghasilkan garis lurus yang sama persis di atas penggaris 24 cm!',
    },
    {
      title: '4. Transisi ke Lingkaran: Mengapa Ada Pi (π)?',
      goal: 'Menjelaskan misteri nilai pi (π ≈ 3.14 atau 22/7) melalui pembentangan busur lingkaran.',
      analogy: 'Roda sepeda yang digelindingkan satu putaran penuh meninggalkan jejak sejauh kelilingnya.',
      misconception: 'Siswa menganggap lingkaran tidak punya sisi sehingga tidak bisa diukur kelilingnya.',
      tip: 'Tunjukkan pita keliling lingkaran yang dibentangkan lurus tepat sama dengan diameter dikalikan 3.14!',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="poly-card p-6 bg-gradient-to-r from-blue-50 to-indigo-50/60 border border-blue-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-100 text-blue-800 mb-1">
                Panduan Pendidik & Demonstrasi Kelas
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Pedoman Pengajaran Interaktif PeriLearn
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sounds.playPop();
              onSwitchToExplorer();
            }}
            className="px-4 py-2.5 rounded-xl font-bold text-xs text-white btn-poly-primary flex items-center gap-1.5 uppercase tracking-wide shrink-0"
          >
            <Presentation className="w-4 h-4" />
            <span>Buka Demonstrasi Kanvas</span>
          </button>
        </div>
      </div>

      {/* Step Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {teachingSteps.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                sounds.playClick();
                setActiveStep(idx);
              }}
              className={`p-3.5 rounded-xl text-left transition-all border ${
                isActive
                  ? 'bg-blue-50/90 border-blue-600 shadow-xs ring-1 ring-blue-500'
                  : 'bg-white hover:bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-[10px] font-extrabold uppercase text-blue-600 mb-0.5">
                Langkah {idx + 1}
              </div>
              <div className="text-xs font-bold text-slate-900 line-clamp-2">
                {step.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Card */}
      <div className="poly-card p-6 space-y-5 bg-white border border-slate-200 shadow-sm">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            {teachingSteps[activeStep].title}
          </h3>
          <p className="text-xs text-slate-600 mt-1">
            <strong>Target Kompetensi:</strong> {teachingSteps[activeStep].goal}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Analogy */}
          <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200">
            <div className="flex items-center gap-1.5 text-blue-800 font-bold text-xs uppercase mb-1.5">
              <Lightbulb className="w-4 h-4 text-blue-600" />
              <span>Analogi Konseptual:</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {teachingSteps[activeStep].analogy}
            </p>
          </div>

          {/* Misconception */}
          <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200">
            <div className="flex items-center gap-1.5 text-rose-800 font-bold text-xs uppercase mb-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Miskonsepsi Umum:</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {teachingSteps[activeStep].misconception}
            </p>
          </div>

          {/* Teacher Tip */}
          <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
            <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-xs uppercase mb-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Tips Guru di Kelas:</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {teachingSteps[activeStep].tip}
            </p>
          </div>
        </div>

        {/* Discussion Questions */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-xs font-bold uppercase text-slate-700 block mb-2">
            Pertanyaan Pemantik Diskusi Siswa:
          </span>
          <ul className="space-y-1.5 text-xs text-slate-600 font-medium">
            <li className="flex items-center gap-2">
              <span className="text-blue-600 font-bold">1.</span>
              <span>"Jika kita berjalan mengelilingi lapangan bola, apakah kita menginjak garis putih batas tepi atau rumput di tengahnya?"</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600 font-bold">2.</span>
              <span>"Mengapa saat persegi panjang dibentangkan, ada 2 warna biru dan 2 warna hijau yang saling berpasangan?"</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600 font-bold">3.</span>
              <span>"Bagaimana cara membuktikan keliling lingkaran secara lurus tanpa perlu tali melingkar?"</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
