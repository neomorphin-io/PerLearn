import React from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';

/**
 * FormulaBreakdown - Shows live synchronized mathematical formula in clean Polypad style
 */
export default function FormulaBreakdown({
  shapeConfig,
  params,
  highlightSegment,
  setHighlightSegment,
  unfoldProgress,
}) {
  if (!shapeConfig) return null;

  const segments = shapeConfig.getSegments(params);
  const totalPerimeter = shapeConfig.calculatePerimeter(params);
  const formulaInfo = shapeConfig.getFormulaString(params);

  return (
    <div className="poly-card p-5 space-y-4 bg-white border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Penjabaran Rumus & Operasi Hitung</h3>
            <p className="text-[11px] text-slate-500">Sinkronisasi otomatis dengan dimensi bangun</p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-blue-700 border border-slate-200">
          {formulaInfo.formula}
        </span>
      </div>

      {/* 1. Color-Coded Segment Addition Equation */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
          1. Penjumlahan Segmen Sisi:
        </label>

        <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
          <span className="font-extrabold text-slate-900 text-sm">Keliling (K) = </span>

          {segments.map((seg, idx) => {
            const isHovered = highlightSegment === seg.id;
            return (
              <React.Fragment key={seg.id}>
                {idx > 0 && <span className="font-bold text-slate-400 text-sm">+</span>}

                <button
                  type="button"
                  onMouseEnter={() => setHighlightSegment(seg.id)}
                  onMouseLeave={() => setHighlightSegment(null)}
                  className={`group relative flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-bold text-xs transition-all transform ${
                    isHovered
                      ? 'scale-105 shadow-md ring-2 ring-slate-900 z-10'
                      : 'hover:scale-102 shadow-xs'
                  }`}
                  style={{ backgroundColor: seg.color }}
                >
                  <span className="text-white drop-shadow-xs">{seg.name}:</span>
                  <span className="bg-black/20 px-1 py-0.5 rounded text-white font-extrabold">
                    {seg.length} cm
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* 2. Step by Step Calculation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-[10px] font-bold text-slate-500 uppercase">Rumus Cepat:</div>
          <div className="text-xs font-extrabold text-blue-700 mt-0.5">
            {formulaInfo.formula}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {formulaInfo.altFormula}
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-[10px] font-bold text-slate-500 uppercase">Substitusi Nilai:</div>
          <div className="text-xs font-extrabold text-amber-700 mt-0.5">
            = {formulaInfo.breakdown}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            = {totalPerimeter} cm
          </div>
        </div>
      </div>

      {/* 3. Final Total Result Banner */}
      <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-white">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
              Total Keliling (K)
            </div>
            <div className="text-[11px] text-blue-100/90">
              Panjang seluruh garis tepi bangun
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {totalPerimeter} <span className="text-lg font-bold text-blue-200">cm</span>
          </div>
          <div className="text-[11px] font-semibold text-blue-200">
            = {(totalPerimeter / 100).toFixed(2)} meter
          </div>
        </div>
      </div>
    </div>
  );
}
