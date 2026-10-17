import React from 'react';
import { sounds } from '../../audio/soundEffects';
import { ArrowRight, Compass, Sparkles, Scissors, Layers, CheckCircle } from 'lucide-react';
import { SHAPES_LIST } from '../../data/shapesData';

/**
 * TravelogueHome - Authentic editorial landing page styled exactly like Image 2
 * Directs users to the next page containing the interactive canvas!
 */
export default function TravelogueHome({
  onOpenCanvas,
  onSelectShape,
  setActiveTab,
}) {
  const latestArticles = [
    {
      date: '05.10.2026',
      title: 'Persegi & Keajaiban 4 Sisi Berkeliling Sama',
      shapeId: 'persegi',
      summary: 'Membuktikan bahwa K = 4 × s dengan membentangkan 4 sisi identik ke penggaris.',
    },
    {
      date: '08.20.2025',
      title: 'Bagaimana Membentangkan Persegi Panjang Menjadi Garis Lurus',
      shapeId: 'persegi_panjang',
      summary: 'Mengapa dua pasang sisi sejajar selalu menghasilkan rumus 2 × (p + l)?',
    },
    {
      date: '07.16.2025',
      title: 'Segitiga: Menjumlahkan Tiga Ruas Garis Pembatas',
      shapeId: 'segitiga',
      summary: 'Perjalanan mengelilingi 3 titik sudut segitiga sama sisi, siku-siku, dan sama kaki.',
    },
    {
      date: '04.30.2025',
      title: 'Misteri Busur Lingkaran: Dari Mana Asal Nilai Pi (π)?',
      shapeId: 'lingkaran',
      summary: 'Menggelindingkan roda keliling lingkaran menjadi satu pita lurus sepanjang π × d.',
    },
    {
      date: '03.16.2025',
      title: 'Trapesium & Layang-layang: Dua Pasang Sisi Kemitraan',
      shapeId: 'trapesium',
      summary: 'Kalkulasi batas tepi pada bangun bersisi miring dan diagonal simetris.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-6 sm:py-10 px-4 sm:px-6">
      {/* 2-Column Editorial Grid (Exact Layout from Image 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Hand-drawn Note & The Latest List */}
        <div className="lg:col-span-5 space-y-6">
          {/* Handwritten Subtitle Note from Image 2 */}
          <div className="font-hand text-slate-800 text-lg sm:text-xl leading-snug">
            <p>
              Media edukasi interaktif untuk menginspirasi dan mencerahkan siswa seputar konsep keliling bangun datar!
            </p>
            <p className="text-sm text-slate-600 mt-2">
              Untuk panduan guru & lembar kerja siswa, hubungi kami di{' '}
              <a href="mailto:guru@perilearn.com" className="text-blue-600 underline">
                guru@perilearn.com
              </a>
              .
            </p>
          </div>

          {/* Black Slanted Banner: THE LATEST (from Image 2) */}
          <div>
            <div className="inline-block bg-slate-950 text-white font-poster text-2xl sm:text-3xl px-4 py-1 uppercase tracking-wider -skew-x-12 shadow-sm mb-4">
              <span className="skew-x-12 inline-block">THE LATEST</span>
            </div>

            {/* List of Latest Articles / Shapes */}
            <div className="space-y-4">
              {latestArticles.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    sounds.playPop();
                    onSelectShape(item.shapeId);
                  }}
                  className="group cursor-pointer border-b border-slate-300 pb-3 hover:border-slate-800 transition-colors"
                >
                  <div className="font-mono text-xs font-bold text-slate-500">
                    {item.date}
                  </div>
                  <h3 className="font-sans font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-blue-600 leading-snug transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5 line-clamp-1 font-medium">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Archive Link with Arrow (from Image 2) */}
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setActiveTab('encyclopedia');
              }}
              className="mt-4 font-hand text-lg text-slate-900 font-bold hover:text-blue-600 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>➔ LIHAT SEMUA BANGUN DATAR</span>
            </button>
          </div>
        </div>

        {/* Right Column: Featured Lab Card with Comic Speech Bubble (from Image 2) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Black Slanted Banner: A FEATURED LAB: (from Image 2) */}
          <div className="inline-block bg-slate-950 text-white font-poster text-2xl sm:text-3xl px-4 py-1 uppercase tracking-wider -skew-x-12 shadow-sm">
            <span className="skew-x-12 inline-block">A FEATURED LAB:</span>
          </div>

          {/* Article Title & Byline */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
              Bedah & Bentangkan: Mengapa Keliling Menjadi Garis Lurus?
            </h2>
            <div className="text-xs sm:text-sm text-slate-600 font-semibold mt-1">
              Oleh Tim Laboratorium Matematika PeriLearn
            </div>
            <hr className="mt-2 border-t-2 border-slate-400 w-24" />
          </div>

          {/* The Large Comic Speech Bubble Graphic Card (from Image 2) */}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#84cc16] via-[#22c55e] to-[#15803d] p-6 sm:p-8 border-4 border-slate-900 shadow-[6px_6px_0px_#111827]">
            {/* White Comic Speech Bubble (Exact from Image 2) */}
            <div className="relative bg-white rounded-[2.5rem] border-4 border-slate-900 p-6 sm:p-8 text-center shadow-[4px_4px_0px_rgba(0,0,0,0.15)]">
              {/* Speech bubble pointer tail */}
              <div
                className="absolute -bottom-6 left-16 w-0 h-0 border-t-[26px] border-t-white border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent drop-shadow-sm"
              />
              <div
                className="absolute -bottom-7 left-15 w-0 h-0 border-t-[28px] border-t-slate-900 border-l-[22px] border-l-transparent border-r-[22px] border-r-transparent -z-10"
              />

              {/* Bold Comic Headline inside bubble */}
              <h3 className="font-poster text-3xl sm:text-5xl text-slate-950 leading-[0.9] uppercase tracking-normal mb-3">
                BAGAIMANA CARA
                <br />
                MENGUKUR KELILING
                <br />
                DENGAN PENGGARIS?
              </h3>

              <p className="font-hand text-base sm:text-lg text-slate-700 leading-snug max-w-md mx-auto">
                "Jika kita memotong sudut bangun datar 2D lalu membentangkannya lurus, apakah panjangnya sama persis dengan total keliling pada penggaris?"
              </p>
            </div>

            {/* Card Content & Action Button (Navigates to Canvas Page!) */}
            <div className="mt-8 text-center text-white">
              <div className="font-poster text-xl sm:text-2xl uppercase tracking-wider text-lime-100 mb-1">
                LABORATORIUM MANIPULATIF GEOMETRI
              </div>
              <div className="font-poster text-2xl sm:text-3xl uppercase tracking-wider text-white font-black mb-4">
                BUKTIKAN SENDIRI DI KANVAS INTERAKTIF
              </div>

              {/* BIG CTA BUTTON TO CANVAS PAGE */}
              <button
                type="button"
                onClick={() => {
                  sounds.playSwoosh();
                  onOpenCanvas();
                }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-poster text-2xl uppercase tracking-wider border-2 border-white shadow-[4px_4px_0px_#ffffff] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Compass className="w-6 h-6 text-amber-400" />
                <span>BUKA KANVAS INTERAKTIF ➔</span>
              </button>

              <div className="mt-3 text-xs text-lime-100 font-medium">
                ✨ Lengkap dengan 7 bangun datar, penggaris digital cm/mm, slider ukuran, dan busur derajat!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
