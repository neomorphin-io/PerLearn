// Data definition for all 7 geometric shapes in PeriLearn

export const SHAPES_CONFIG = {
  persegi: {
    id: 'persegi',
    name: 'Persegi',
    englishName: 'Square',
    icon: 'Square',
    description: 'Bangun datar beraturan dengan 4 sisi sama panjang dan 4 sudut siku-siku (90°).',
    badgeColor: 'bg-blooket-blue',
    defaultParams: {
      sisi: 6, // cm
    },
    paramLimits: {
      sisi: { min: 2, max: 15, step: 1, label: 'Panjang Sisi (s)', unit: 'cm' },
    },
    presets: [
      { label: 'Ubin Lantai', params: { sisi: 4 } },
      { label: 'Papan Catur Mini', params: { sisi: 8 } },
      { label: 'Kotak Kado', params: { sisi: 12 } },
    ],
    getSegments: (params) => {
      const s = Number(params.sisi);
      return [
        { id: 'side-a', label: 'Sisi 1 (Atas)', length: s, color: '#0284c7', textColor: 'text-sky-400', bgBadge: 'bg-sky-500', name: 'Sisi A' },
        { id: 'side-b', label: 'Sisi 2 (Kanan)', length: s, color: '#059669', textColor: 'text-emerald-400', bgBadge: 'bg-emerald-500', name: 'Sisi B' },
        { id: 'side-c', label: 'Sisi 3 (Bawah)', length: s, color: '#d97706', textColor: 'text-amber-400', bgBadge: 'bg-amber-500', name: 'Sisi C' },
        { id: 'side-d', label: 'Sisi 4 (Kiri)', length: s, color: '#e11d48', textColor: 'text-rose-400', bgBadge: 'bg-rose-500', name: 'Sisi D' },
      ];
    },
    calculatePerimeter: (params) => {
      const s = Number(params.sisi);
      return 4 * s;
    },
    getFormulaString: (params) => {
      const s = Number(params.sisi);
      return {
        formula: 'K = 4 × s',
        altFormula: 'K = s + s + s + s',
        breakdown: `${s} + ${s} + ${s} + ${s}`,
        total: 4 * s,
      };
    },
  },

  persegi_panjang: {
    id: 'persegi_panjang',
    name: 'Persegi Panjang',
    englishName: 'Rectangle',
    icon: 'RectangleHorizontal',
    description: 'Bangun datar dengan 4 sisi, di mana 2 pasang sisi yang berhadapan sama panjang dan sejajar.',
    badgeColor: 'bg-blooket-purple',
    defaultParams: {
      panjang: 8,
      lebar: 5,
    },
    paramLimits: {
      panjang: { min: 4, max: 18, step: 1, label: 'Panjang (p)', unit: 'cm' },
      lebar: { min: 2, max: 12, step: 1, label: 'Lebar (l)', unit: 'cm' },
    },
    presets: [
      { label: 'Buku Tulis', params: { panjang: 7, lebar: 4 } },
      { label: 'Layar HP', params: { panjang: 12, lebar: 6 } },
      { label: 'Meja Belajar', params: { panjang: 16, lebar: 9 } },
    ],
    getSegments: (params) => {
      const p = Number(params.panjang);
      const l = Number(params.lebar);
      return [
        { id: 'side-p1', label: 'Panjang Atas (p)', length: p, color: '#0284c7', textColor: 'text-sky-400', bgBadge: 'bg-sky-500', name: 'Panjang 1' },
        { id: 'side-l1', label: 'Lebar Kanan (l)', length: l, color: '#059669', textColor: 'text-emerald-400', bgBadge: 'bg-emerald-500', name: 'Lebar 1' },
        { id: 'side-p2', label: 'Panjang Bawah (p)', length: p, color: '#d97706', textColor: 'text-amber-400', bgBadge: 'bg-amber-500', name: 'Panjang 2' },
        { id: 'side-l2', label: 'Lebar Kiri (l)', length: l, color: '#e11d48', textColor: 'text-rose-400', bgBadge: 'bg-rose-500', name: 'Lebar 2' },
      ];
    },
    calculatePerimeter: (params) => {
      const p = Number(params.panjang);
      const l = Number(params.lebar);
      return 2 * (p + l);
    },
    getFormulaString: (params) => {
      const p = Number(params.panjang);
      const l = Number(params.lebar);
      return {
        formula: 'K = 2 × (p + l)',
        altFormula: 'K = p + l + p + l',
        breakdown: `${p} + ${l} + ${p} + ${l}`,
        total: 2 * (p + l),
      };
    },
  },

  segitiga: {
    id: 'segitiga',
    name: 'Segitiga',
    englishName: 'Triangle',
    icon: 'Triangle',
    description: 'Bangun datar yang dibatasi oleh tiga ruas garis lurus dengan tiga titik sudut.',
    badgeColor: 'bg-blooket-green',
    defaultParams: {
      type: 'sama_sisi', // sama_sisi, siku_siku, sama_kaki
      sisiA: 6,
      sisiB: 6,
      sisiC: 6,
    },
    paramLimits: {
      sisiA: { min: 3, max: 15, step: 1, label: 'Sisi A (Alas)', unit: 'cm' },
      sisiB: { min: 3, max: 15, step: 1, label: 'Sisi B (Kanan)', unit: 'cm' },
      sisiC: { min: 3, max: 15, step: 1, label: 'Sisi C (Kiri/Miring)', unit: 'cm' },
    },
    presets: [
      { label: 'Sama Sisi (6-6-6)', params: { type: 'sama_sisi', sisiA: 6, sisiB: 6, sisiC: 6 } },
      { label: 'Siku-Siku (3-4-5)', params: { type: 'siku_siku', sisiA: 4, sisiB: 3, sisiC: 5 } },
      { label: 'Sama Kaki (6-8-8)', params: { type: 'sama_kaki', sisiA: 6, sisiB: 8, sisiC: 8 } },
    ],
    getSegments: (params) => {
      const a = Number(params.sisiA);
      const b = Number(params.sisiB);
      const c = Number(params.sisiC);
      return [
        { id: 'side-a', label: 'Sisi A (Bawah)', length: a, color: '#0284c7', textColor: 'text-sky-400', bgBadge: 'bg-sky-500', name: 'Sisi A' },
        { id: 'side-b', label: 'Sisi B (Kanan)', length: b, color: '#059669', textColor: 'text-emerald-400', bgBadge: 'bg-emerald-500', name: 'Sisi B' },
        { id: 'side-c', label: 'Sisi C (Kiri)', length: c, color: '#e11d48', textColor: 'text-rose-400', bgBadge: 'bg-rose-500', name: 'Sisi C' },
      ];
    },
    calculatePerimeter: (params) => {
      return Number(params.sisiA) + Number(params.sisiB) + Number(params.sisiC);
    },
    getFormulaString: (params) => {
      const a = Number(params.sisiA);
      const b = Number(params.sisiB);
      const c = Number(params.sisiC);
      return {
        formula: 'K = Sisi A + Sisi B + Sisi C',
        altFormula: 'K = a + b + c',
        breakdown: `${a} + ${b} + ${c}`,
        total: a + b + c,
      };
    },
  },

  lingkaran: {
    id: 'lingkaran',
    name: 'Lingkaran',
    englishName: 'Circle',
    icon: 'Circle',
    description: 'Kumpulan semua titik pada bidang datar yang berjarak sama (jari-jari r) dari titik pusat.',
    badgeColor: 'bg-blooket-yellow',
    defaultParams: {
      jariJari: 7, // cm
    },
    paramLimits: {
      jariJari: { min: 2, max: 14, step: 0.5, label: 'Jari-jari (r)', unit: 'cm' },
    },
    presets: [
      { label: 'Koin Logam (r = 3.5)', params: { jariJari: 3.5 } },
      { label: 'Piring Makan (r = 7)', params: { jariJari: 7 } },
      { label: 'Jam Dinding (r = 10.5)', params: { jariJari: 10.5 } },
    ],
    getSegments: (params) => {
      const r = Number(params.jariJari);
      const d = 2 * r;
      const k = parseFloat((2 * Math.PI * r).toFixed(1));
      return [
        { id: 'circ', label: `Busur Keliling Penuh (d = ${d} cm)`, length: k, color: '#f59e0b', textColor: 'text-amber-400', bgBadge: 'bg-amber-500', name: 'Keliling Melingkar' },
      ];
    },
    calculatePerimeter: (params) => {
      const r = Number(params.jariJari);
      return parseFloat((2 * Math.PI * r).toFixed(2));
    },
    getFormulaString: (params) => {
      const r = Number(params.jariJari);
      const d = 2 * r;
      const k = parseFloat((2 * Math.PI * r).toFixed(2));
      const useFraction = r % 7 === 0 || (r * 2) % 7 === 0;
      return {
        formula: 'K = 2 × π × r  (atau K = π × d)',
        altFormula: useFraction ? `π = 22/7, d = ${d} cm` : `π ≈ 3.14, r = ${r} cm`,
        breakdown: useFraction ? `(22/7) × ${d} cm` : `2 × 3.14 × ${r} cm`,
        total: k,
      };
    },
  },

  trapesium: {
    id: 'trapesium',
    name: 'Trapesium',
    englishName: 'Trapezoid',
    icon: 'Layers',
    description: 'Bangun datar segi empat yang mempunyai tepat sepasang sisi yang sejajar.',
    badgeColor: 'bg-blooket-rose',
    defaultParams: {
      atas: 5,
      bawah: 9,
      miringKiri: 5,
      miringKanan: 5,
    },
    paramLimits: {
      atas: { min: 3, max: 12, step: 1, label: 'Sisi Atas (a)', unit: 'cm' },
      bawah: { min: 5, max: 18, step: 1, label: 'Sisi Bawah (b)', unit: 'cm' },
      miringKiri: { min: 3, max: 12, step: 1, label: 'Sisi Kiri (c)', unit: 'cm' },
      miringKanan: { min: 3, max: 12, step: 1, label: 'Sisi Kanan (d)', unit: 'cm' },
    },
    presets: [
      { label: 'Sama Kaki (5-9-5-5)', params: { atas: 5, bawah: 9, miringKiri: 5, miringKanan: 5 } },
      { label: 'Siku-Siku (4-8-3-5)', params: { atas: 4, bawah: 8, miringKiri: 3, miringKanan: 5 } },
      { label: 'Atap Rumah (6-12-6-6)', params: { atas: 6, bawah: 12, miringKiri: 6, miringKanan: 6 } },
    ],
    getSegments: (params) => {
      const a = Number(params.atas);
      const b = Number(params.bawah);
      const c = Number(params.miringKiri);
      const d = Number(params.miringKanan);
      return [
        { id: 'trap-a', label: 'Sisi Atas (a)', length: a, color: '#0284c7', textColor: 'text-sky-400', bgBadge: 'bg-sky-500', name: 'Sisi Atas' },
        { id: 'trap-d', label: 'Sisi Kanan (d)', length: d, color: '#059669', textColor: 'text-emerald-400', bgBadge: 'bg-emerald-500', name: 'Sisi Kanan' },
        { id: 'trap-b', label: 'Sisi Bawah (b)', length: b, color: '#d97706', textColor: 'text-amber-400', bgBadge: 'bg-amber-500', name: 'Sisi Bawah' },
        { id: 'trap-c', label: 'Sisi Kiri (c)', length: c, color: '#e11d48', textColor: 'text-rose-400', bgBadge: 'bg-rose-500', name: 'Sisi Kiri' },
      ];
    },
    calculatePerimeter: (params) => {
      return Number(params.atas) + Number(params.bawah) + Number(params.miringKiri) + Number(params.miringKanan);
    },
    getFormulaString: (params) => {
      const a = Number(params.atas);
      const b = Number(params.bawah);
      const c = Number(params.miringKiri);
      const d = Number(params.miringKanan);
      return {
        formula: 'K = a + b + c + d',
        altFormula: 'Jumlah keempat sisinya',
        breakdown: `${a} + ${d} + ${b} + ${c}`,
        total: a + b + c + d,
      };
    },
  },

  belah_ketupat: {
    id: 'belah_ketupat',
    name: 'Belah Ketupat',
    englishName: 'Rhombus',
    icon: 'Diamond',
    description: 'Bangun datar segi empat yang keempat sisinya sama panjang dengan sudut berhadapan sama besar.',
    badgeColor: 'bg-blooket-cyan',
    defaultParams: {
      sisi: 6,
    },
    paramLimits: {
      sisi: { min: 2, max: 15, step: 1, label: 'Panjang Sisi (s)', unit: 'cm' },
    },
    presets: [
      { label: 'Ketupat Lebaran', params: { sisi: 5 } },
      { label: 'Rambu Lalu Lintas', params: { sisi: 8 } },
      { label: 'Ubin Berlian', params: { sisi: 11 } },
    ],
    getSegments: (params) => {
      const s = Number(params.sisi);
      return [
        { id: 'rhomb-1', label: 'Sisi Kanan Atas (s)', length: s, color: '#0284c7', textColor: 'text-sky-400', bgBadge: 'bg-sky-500', name: 'Sisi 1' },
        { id: 'rhomb-2', label: 'Sisi Kanan Bawah (s)', length: s, color: '#059669', textColor: 'text-emerald-400', bgBadge: 'bg-emerald-500', name: 'Sisi 2' },
        { id: 'rhomb-3', label: 'Sisi Kiri Bawah (s)', length: s, color: '#d97706', textColor: 'text-amber-400', bgBadge: 'bg-amber-500', name: 'Sisi 3' },
        { id: 'rhomb-4', label: 'Sisi Kiri Atas (s)', length: s, color: '#e11d48', textColor: 'text-rose-400', bgBadge: 'bg-rose-500', name: 'Sisi 4' },
      ];
    },
    calculatePerimeter: (params) => {
      const s = Number(params.sisi);
      return 4 * s;
    },
    getFormulaString: (params) => {
      const s = Number(params.sisi);
      return {
        formula: 'K = 4 × s',
        altFormula: 'K = s + s + s + s',
        breakdown: `${s} + ${s} + ${s} + ${s}`,
        total: 4 * s,
      };
    },
  },

  layang_layang: {
    id: 'layang_layang',
    name: 'Layang-layang',
    englishName: 'Kite',
    icon: 'Feather',
    description: 'Bangun datar segi empat yang mempunyai dua pasang sisi berdampingan sama panjang.',
    badgeColor: 'bg-blooket-teal',
    defaultParams: {
      sisiPendek: 5,
      sisiPanjang: 8,
    },
    paramLimits: {
      sisiPendek: { min: 3, max: 12, step: 1, label: 'Sisi Pendek (a)', unit: 'cm' },
      sisiPanjang: { min: 5, max: 16, step: 1, label: 'Sisi Panjang (b)', unit: 'cm' },
    },
    presets: [
      { label: 'Layangan Kertas', params: { sisiPendek: 4, sisiPanjang: 7 } },
      { label: 'Layangan Tradisional', params: { sisiPendek: 6, sisiPanjang: 10 } },
      { label: 'Layangan Hias Besar', params: { sisiPendek: 8, sisiPanjang: 14 } },
    ],
    getSegments: (params) => {
      const a = Number(params.sisiPendek);
      const b = Number(params.sisiPanjang);
      return [
        { id: 'kite-a1', label: 'Sisi Pendek 1 (a)', length: a, color: '#0284c7', textColor: 'text-sky-400', bgBadge: 'bg-sky-500', name: 'Sisi Pendek 1' },
        { id: 'kite-b1', label: 'Sisi Panjang 1 (b)', length: b, color: '#059669', textColor: 'text-emerald-400', bgBadge: 'bg-emerald-500', name: 'Sisi Panjang 1' },
        { id: 'kite-b2', label: 'Sisi Panjang 2 (b)', length: b, color: '#d97706', textColor: 'text-amber-400', bgBadge: 'bg-amber-500', name: 'Sisi Panjang 2' },
        { id: 'kite-a2', label: 'Sisi Pendek 2 (a)', length: a, color: '#e11d48', textColor: 'text-rose-400', bgBadge: 'bg-rose-500', name: 'Sisi Pendek 2' },
      ];
    },
    calculatePerimeter: (params) => {
      const a = Number(params.sisiPendek);
      const b = Number(params.sisiPanjang);
      return 2 * (a + b);
    },
    getFormulaString: (params) => {
      const a = Number(params.sisiPendek);
      const b = Number(params.sisiPanjang);
      return {
        formula: 'K = 2 × (a + b)',
        altFormula: 'K = a + b + b + a',
        breakdown: `${a} + ${b} + ${b} + ${a}`,
        total: 2 * (a + b),
      };
    },
  },
};

export const SHAPES_LIST = Object.values(SHAPES_CONFIG);
