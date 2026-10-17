import React from 'react';

export const BLOOKS = [
  {
    id: 'peribot',
    name: 'PeriBot 3000',
    title: 'Robot Pengukur',
    rarity: 'Common',
    color: '#0084ff',
    shadowColor: '#005cb3',
    dialogues: {
      idle: 'Halo Sobat Peri! Pilih bangun datar dan bentangkan sisinya yuk!',
      unfold: 'Wuss! Semua sisi sekarang membentang lurus di atas penggaris!',
      correct: 'Bip-bop! Kalkulasi keliling kamu 100% akurat!',
      wrong: 'Bip-tetot! Coba jumlahkan semua sisinya sekali lagi ya!',
    },
    renderFace: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
        <rect x="5" y="5" width="90" height="90" rx="22" fill="#0084ff" />
        <rect x="15" y="15" width="70" height="50" rx="14" fill="#091a36" />
        {/* Robot eyes (cyan screens) */}
        <rect x="25" y="28" width="18" height="18" rx="5" fill="#00f0ff" />
        <circle cx="34" cy="37" r="4" fill="#091a36" />
        <rect x="57" y="28" width="18" height="18" rx="5" fill="#00f0ff" />
        <circle cx="66" cy="37" r="4" fill="#091a36" />
        {/* Antenna */}
        <circle cx="50" cy="5" r="5" fill="#fbbf24" />
        <line x1="50" y1="5" x2="50" y2="12" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        {/* Smile mouth LEDs */}
        <path d="M30 75 Q50 85 70 75" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Cheeks */}
        <circle cx="20" cy="74" r="5" fill="#f43f5e" opacity="0.6" />
        <circle cx="80" cy="74" r="5" fill="#f43f5e" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: 'froggie',
    name: 'Froggie Peri',
    title: 'Katak Loncat',
    rarity: 'Uncommon',
    color: '#10b981',
    shadowColor: '#047857',
    dialogues: {
      idle: 'Ribbit! Keliling itu seperti aku melompati setiap sisi sampai kembali ke awal!',
      unfold: 'Kuaaak! Garisnya sekarang jadi jembatan lurus panjang!',
      correct: 'Ribbit! Hebat sekali jawabanmu benar!',
      wrong: 'Jangan menyerah! Ingat, keliling = jumlah semua sisi!',
    },
    renderFace: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
        <rect x="5" y="5" width="90" height="90" rx="22" fill="#10b981" />
        {/* Big frog eyes */}
        <circle cx="28" cy="18" r="16" fill="#10b981" />
        <circle cx="72" cy="18" r="16" fill="#10b981" />
        <circle cx="28" cy="18" r="12" fill="#ffffff" />
        <circle cx="72" cy="18" r="12" fill="#ffffff" />
        <circle cx="30" cy="18" r="6" fill="#1e293b" />
        <circle cx="74" cy="18" r="6" fill="#1e293b" />
        <circle cx="28" cy="15" r="2.5" fill="#ffffff" />
        <circle cx="72" cy="15" r="2.5" fill="#ffffff" />
        {/* Rosy cheeks */}
        <ellipse cx="22" cy="56" rx="7" ry="5" fill="#f43f5e" opacity="0.5" />
        <ellipse cx="78" cy="56" rx="7" ry="5" fill="#f43f5e" opacity="0.5" />
        {/* Big smile */}
        <path d="M30 52 Q50 72 70 52" stroke="#064e3b" strokeWidth="5" strokeLinecap="round" fill="#34d399" />
      </svg>
    ),
  },
  {
    id: 'foxy',
    name: 'Foxy Pintar',
    title: 'Rubah Geometri',
    rarity: 'Rare',
    color: '#f97316',
    shadowColor: '#c2410c',
    dialogues: {
      idle: 'Trik rahasia: perhatikan kode warna pada tiap sisi bangun datar!',
      unfold: 'Keren kan? Bangun datar 2D bisa diurai jadi 1 dimensi di penggaris!',
      correct: 'Brilian! Kamu secerdas rubah geometri!',
      wrong: 'Ups, hampir tepat! Cek lagi operasi hitungnya ya.',
    },
    renderFace: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
        <rect x="5" y="5" width="90" height="90" rx="22" fill="#f97316" />
        {/* Fox ears */}
        <polygon points="12,18 28,2 38,20" fill="#ea580c" />
        <polygon points="18,17 28,6 34,18" fill="#ffffff" />
        <polygon points="88,18 72,2 62,20" fill="#ea580c" />
        <polygon points="82,17 72,6 66,18" fill="#ffffff" />
        {/* White cheeks */}
        <path d="M12 55 Q35 75 50 65 Q65 75 88 55 Q95 80 50 88 Q5 80 12 55" fill="#ffffff" />
        {/* Eyes */}
        <ellipse cx="32" cy="46" rx="6" ry="8" fill="#1e293b" />
        <ellipse cx="68" cy="46" rx="6" ry="8" fill="#1e293b" />
        <circle cx="34" cy="43" r="2.5" fill="#ffffff" />
        <circle cx="70" cy="43" r="2.5" fill="#ffffff" />
        {/* Nose */}
        <polygon points="46,62 54,62 50,68" fill="#0f172a" />
        <path d="M50 68 L50 74 M45 74 Q50 78 55 74" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    id: 'kitty',
    name: 'Kitty Cube',
    title: 'Kucing Lucu',
    rarity: 'Common',
    color: '#ec4899',
    shadowColor: '#be185d',
    dialogues: {
      idle: 'Meow! Belajar keliling bareng aku seru banget lho!',
      unfold: 'Lihat benangnya membentang lurus! Seperti gulungan benangku!',
      correct: 'Purr-fect! Kamu jagoan matematika sejati!',
      wrong: 'Meow, jangan sedih! Ayo coba kerjakan lagi bersama!',
    },
    renderFace: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
        <rect x="5" y="5" width="90" height="90" rx="22" fill="#ec4899" />
        {/* Cat ears */}
        <polygon points="10,22 24,4 40,22" fill="#db2777" />
        <polygon points="16,21 25,9 34,21" fill="#fbcfe8" />
        <polygon points="90,22 76,4 60,22" fill="#db2777" />
        <polygon points="84,21 75,9 66,21" fill="#fbcfe8" />
        {/* Eyes */}
        <ellipse cx="33" cy="46" rx="6" ry="8" fill="#1e293b" />
        <ellipse cx="67" cy="46" rx="6" ry="8" fill="#1e293b" />
        <circle cx="35" cy="43" r="2.5" fill="#ffffff" />
        <circle cx="69" cy="43" r="2.5" fill="#ffffff" />
        {/* Whiskers */}
        <line x1="8" y1="46" x2="22" y2="48" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="8" y1="56" x2="22" y2="54" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="92" y1="46" x2="78" y2="48" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="92" y1="56" x2="78" y2="54" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        {/* Pink nose & smile */}
        <polygon points="46,55 54,55 50,60" fill="#ffffff" />
        <path d="M44 64 Q50 69 56 64" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Cheeks */}
        <circle cx="22" cy="58" r="6" fill="#f43f5e" opacity="0.4" />
        <circle cx="78" cy="58" r="6" fill="#f43f5e" opacity="0.4" />
      </svg>
    ),
  },
  {
    id: 'owl',
    name: 'Prof. Owl',
    title: 'Pakar Rumus',
    rarity: 'Legendary',
    color: '#8b5cf6',
    shadowColor: '#6d28d9',
    dialogues: {
      idle: 'Hoot! Ingat rumus dasarnya: keliling adalah lintasan mengelilingi batas tepi bangun!',
      unfold: 'Perhatikan skala centimeter di penggaris digital di bawahnya!',
      correct: 'Hoot hoot! Analisis matematis yang sangat sempurna!',
      wrong: 'Kesalahan adalah awal pemahaman. Teliti kembali penjumlahan sisinya!',
    },
    renderFace: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
        <rect x="5" y="5" width="90" height="90" rx="22" fill="#8b5cf6" />
        {/* Graduation cap or ear tufts */}
        <polygon points="12,18 25,6 35,22" fill="#6d28d9" />
        <polygon points="88,18 75,6 65,22" fill="#6d28d9" />
        {/* Big owl spectacles */}
        <circle cx="34" cy="44" r="16" fill="#fbbf24" stroke="#1e1b4b" strokeWidth="3" />
        <circle cx="66" cy="44" r="16" fill="#fbbf24" stroke="#1e1b4b" strokeWidth="3" />
        <line x1="48" y1="44" x2="52" y2="44" stroke="#1e1b4b" strokeWidth="4" />
        {/* Eyes inside glasses */}
        <circle cx="34" cy="44" r="9" fill="#1e1b4b" />
        <circle cx="66" cy="44" r="9" fill="#1e1b4b" />
        <circle cx="37" cy="41" r="3" fill="#ffffff" />
        <circle cx="69" cy="41" r="3" fill="#ffffff" />
        {/* Beak */}
        <polygon points="46,56 54,56 50,66" fill="#f59e0b" />
        {/* Bow tie */}
        <polygon points="42,80 58,80 50,85" fill="#f43f5e" />
        <polygon points="42,90 58,90 50,85" fill="#f43f5e" />
        <circle cx="50" cy="85" r="3" fill="#fbbf24" />
      </svg>
    ),
  },
];
