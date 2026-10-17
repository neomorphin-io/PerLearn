import React from 'react';
import { SHAPES_LIST } from '../../data/shapesData';
import { sounds } from '../../audio/soundEffects';
import { BookOpen, ExternalLink, Sparkles } from 'lucide-react';

/**
 * EncyclopediaModule - Mathigon Polypad clean visual cheat sheet for all 7 geometric shapes
 */
export default function EncyclopediaModule({ onSelectShapeForExplorer }) {
  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="poly-card p-6 bg-gradient-to-r from-blue-50 to-indigo-50/60 border border-blue-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Ensiklopedia Rumus Keliling Bangun Datar
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Kompilasi karakteristik sisi, rumus keliling, dan contoh benda nyata dalam standar kurikulum.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of 7 Shapes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SHAPES_LIST.map((shape) => {
          const sampleFormula = shape.getFormulaString(shape.defaultParams);

          return (
            <div
              key={shape.id}
              className="poly-card p-5 flex flex-col justify-between bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">
                      {shape.id === 'persegi' && '🟦'}
                      {shape.id === 'persegi_panjang' && '▭'}
                      {shape.id === 'segitiga' && '🔺'}
                      {shape.id === 'lingkaran' && '🟡'}
                      {shape.id === 'trapesium' && '⏢'}
                      {shape.id === 'belah_ketupat' && '🔷'}
                      {shape.id === 'layang_layang' && '🪁'}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        {shape.name}
                      </h3>
                      <span className="text-[10px] font-semibold text-slate-400">
                        {shape.englishName}
                      </span>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    Geometri 2D
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  {shape.description}
                </p>

                {/* Formula Highlight */}
                <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-100 mb-3">
                  <div className="text-[10px] font-bold uppercase text-blue-700 mb-0.5">
                    Rumus Keliling:
                  </div>
                  <div className="text-sm font-extrabold text-blue-900 font-mono">
                    {sampleFormula.formula}
                  </div>
                  <div className="text-[11px] text-blue-700/80 mt-0.5">
                    {sampleFormula.altFormula}
                  </div>
                </div>

                {/* Real-World Examples */}
                <div className="mb-4">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                    Contoh Benda Nyata:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {shape.presets.map((preset, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        ✓ {preset.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  onSelectShapeForExplorer(shape.id);
                }}
                className="w-full py-2 px-3 rounded-lg text-xs font-bold text-white btn-poly-primary flex items-center justify-center gap-1.5 uppercase tracking-wide"
              >
                <span>Buka di Kanvas Manipulatif</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
